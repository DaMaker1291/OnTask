/* OnTask interface: dialogs, focus lock, events and start-up. */
'use strict';

const api = window.ontask;
const overlayRoot = document.getElementById('overlay-root');
const lockRoot = document.getElementById('lock-root');
const toastRoot = document.getElementById('toast-root');
window.OnTaskCatalog = (window.OnTaskEngine && window.OnTaskEngine.CATALOG) || [];

let toastTimer = null;
function toast(message, tone) {
  toastRoot.textContent = message;
  toastRoot.className = 'toast is-visible' + (tone === 'error' ? ' is-error' : '');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastRoot.className = 'toast'; }, 4200);
}
function errText(err) { return (err && err.message) ? err.message : 'Something went wrong. Try again.'; }
function setFormError(form, message) {
  if (!form) { toast(message, 'error'); return; }
  const el = form.querySelector('.form-error');
  if (el) { el.textContent = message; el.hidden = false; try { el.scrollIntoView({ block: 'nearest' }); } catch (e) {} } else toast(message, 'error');
}
function clearFormError(form) { const el = form && form.querySelector('.form-error'); if (el) { el.hidden = true; el.textContent = ''; } }
function focusField(form, selector) { const el = form && form.querySelector(selector); if (el) { try { el.focus(); el.scrollIntoView({ block: 'center' }); } catch (e) {} } }
function plural(n, word) { return n + ' ' + word + (n === 1 ? '' : 's'); }
function persistDrafts() { try { localStorage.setItem('ontask:drafts', JSON.stringify(UI.workDraft || {})); } catch (e) {} }
function formVal(form, name) { const el = form.elements[name]; return el ? String(el.value || '') : ''; }
function busyButton(btn, on, label) { if (!btn) return; if (on) { btn.dataset.label = btn.innerHTML; btn.disabled = true; btn.classList.add('is-busy'); if (label) btn.textContent = label; } else { btn.disabled = false; btn.classList.remove('is-busy'); if (btn.dataset.label) { btn.innerHTML = btn.dataset.label; delete btn.dataset.label; } } }
async function syncSnapshot() { const snap = await api.getSnapshot(); if (snap) handleState(snap); return snap; }
function currentLanguage() { try { return (window.OnTaskI18n && window.OnTaskI18n.normalise(localStorage.getItem('ontask:language') || 'en')) || 'en'; } catch (e) { return 'en'; } }
function tr(key, vars) { const I = window.OnTaskI18n; const lang = currentLanguage(); if (!I) return ''; try { return I.t(key, lang, vars); } catch (e) { return ''; } }
function tOr(key, fallback) { const s = tr(key); return s && s !== key ? s : fallback; }
function applyLanguageDir() {
  const lang = currentLanguage();
  const I = window.OnTaskI18n;
  const info = (I && I.LANGUAGES || []).find(function (l) { return l.code === lang; }) || { dir: 'ltr' };
  try { document.documentElement.lang = lang; document.documentElement.dir = info.dir || 'ltr'; } catch (e) {}
}

/* ---------- modal and focus helpers ---------- */
function getFocusable(root) {
  return Array.from(root.querySelectorAll('button:not([disabled]), [href], input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(el => el.offsetParent !== null || el === document.activeElement);
}
function trapFocusIn(root, e) {
  if (e.key !== 'Tab' || !root) return;
  const list = getFocusable(root);
  if (!list.length) { e.preventDefault(); root.focus(); return; }
  const first = list[0], last = list[list.length - 1];
  if (e.shiftKey && (document.activeElement === first || document.activeElement === root)) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}
function openModal(modal) {
  UI.overlayOpener = document.activeElement;
  UI.modal = modal;
  UI.taskTab = modal.tab || UI.taskTab || 'learn';
  document.body.classList.add('modal-open');
  renderOverlay(true);
}
function closeModal() {
  UI.modal = null; UI.review = null; UI.workFile = null; UI.resourceFile = null; UI.taskEditResources = [];
  overlayRoot.innerHTML = '';
  if (!UI.review) document.body.classList.remove('modal-open');
  const opener = UI.overlayOpener; UI.overlayOpener = null;
  if (opener && opener.isConnected && typeof opener.focus === 'function') { try { opener.focus({ preventScroll: true }); } catch (e) {} }
  UI.lastFocusKey = null;
}
function focusModal(selector) {
  requestAnimationFrame(() => {
    const root = overlayRoot.querySelector('.modal');
    if (!root) return;
    const target = selector ? root.querySelector(selector) : root.querySelector('[data-autofocus]');
    const el = target || root;
    try { el.focus({ preventScroll: false }); } catch (e) {}
  });
}
function renderOverlay(focus) {
  if (UI.review) { overlayRoot.innerHTML = reviewModalHtml(); document.body.classList.add('modal-open'); if (focus) focusReviewTarget(); return; }
  if (!UI.modal) { overlayRoot.innerHTML = ''; return; }
  const m = UI.modal;
  let html = '';
  if (m.type === 'task') html = taskModalHtml();
  else if (m.type === 'taskEdit') html = taskEditModalHtml();
  else if (m.type === 'cardEdit') html = cardEditModalHtml();
  else if (m.type === 'sessionSetup') html = sessionSetupModalHtml();
  else if (m.type === 'rules') html = rulesModalHtml();
  else if (m.type === 'howCards') html = howCardsModalHtml();
  else if (m.type === 'lessonEdit') html = lessonEditModalHtml();
  if (!html) { overlayRoot.innerHTML = ''; return; }
  overlayRoot.innerHTML = html;
  if (focus) focusModal(isTeacherMode() && m.type === 'task' ? '.modal-close' : null);
}
function refreshOverlayPreserve(focusKey) {
  const body = overlayRoot.querySelector('.modal-body');
  const scroll = body ? body.scrollTop : 0;
  let activeKey = focusKey || null;
  const active = document.activeElement;
  if (!activeKey && active && overlayRoot.contains(active) && active.dataset && active.dataset.focusKey) activeKey = active.dataset.focusKey;
  renderOverlay(false);
  const newBody = overlayRoot.querySelector('.modal-body');
  if (newBody) newBody.scrollTop = scroll;
  if (activeKey) {
    const el = overlayRoot.querySelector('[data-focus-key="' + activeKey.replace(/"/g, '\\"') + '"]');
    if (el) { try { el.focus({ preventScroll: true }); } catch (e) {} }
  }
}

/* ---------- task modal ---------- */
function openTask(taskId, tab, teacherMode) {
  const t = taskById(taskId);
  if (!t) { toast('That task was not found.', 'error'); return; }
  UI.workFile = null; UI.workDraftTask = taskId;
  let chosen = tab;
  if (!chosen) {
    if (!t.progress.learnDoneAt) chosen = 'learn';
    else if (!t.progress.practiceDoneAt) chosen = 'practise';
    else if (t.dueCardsCount || t.mistakesCount || (!t.reviewedCards && t.cardsTotal)) chosen = 'recall';
    else chosen = 'space';
  }
  UI.taskTab = chosen;
  openModal({ type: 'task', taskId: taskId, teacherMode: !!teacherMode });
}
function captureWorkDraft() {
  if (!UI.modal || UI.modal.type !== 'task') return;
  const ta = document.getElementById('work-text');
  if (ta) UI.workDraft[UI.modal.taskId] = ta.value;
}
function loopState(t, cards) {
  return {
    learn: t.progress.learnDoneAt ? 'done' : 'todo',
    practise: t.progress.practiceDoneAt ? 'done' : 'todo',
    recall: t.reviewedCards > 0 ? 'done' : 'todo',
    space: cards.length ? (t.reviewedCards > 0 ? 'active' : 'todo') : 'todo'
  };
}
function taskModalHtml() {
  const m = UI.modal; if (!m) return '';
  const t = taskById(m.taskId);
  if (!t) return emptyModalHtml('Task not found', 'This task is no longer here.');
  const teacherMode = isTeacherMode();
  const raw = rawTask(t.id) || {};
  const cards = S.snap.derived.cards.filter(c => c.assignmentId === t.id);
  const sub = t.submissionId ? submissionById(t.submissionId) : null;
  const tab = UI.taskTab || 'learn';
  const ls = loopState(t, cards);
  const stateLabel = { done: 'Done', active: 'Active', todo: '' };
  const tabs = [
    { key: 'learn', label: 'Learn', sub: 'The idea', done: ls.learn },
    { key: 'practise', label: 'Practise', sub: 'Try it', done: ls.practise },
    { key: 'recall', label: 'Recall', sub: 'Book closed', done: ls.recall },
    { key: 'space', label: 'Space', sub: 'Review over time', done: ls.space }
  ];
  const loopTabs = '<div class="loop-tabs" role="tablist" aria-label="Learning loop">' + tabs.map((x, i) => '<button type="button" role="tab" id="looptab-' + x.key + '" class="loop-tab' + (tab === x.key ? ' is-active' : '') + (x.done === 'done' || x.done === 'active' ? ' is-done' : '') + '" aria-selected="' + (tab === x.key) + '" aria-controls="loop-panel" data-action="setTaskTab" data-tab="' + x.key + '" data-focus-key="tab-' + x.key + '"><span class="loop-step">' + (x.done === 'done' || x.done === 'active' ? icon('check', 15) : (i + 1)) + '</span><span class="loop-tab-copy"><strong>' + x.label + '</strong><small>' + x.sub + '</small></span></button>').join('') + '</div>';
  const learnContent = '<div class="loop-panel" id="loop-panel" role="tabpanel" aria-labelledby="looptab-' + tab + '">' + taskTabContent(t, tab, teacherMode, cards, raw) + '</div>';
  const work = (t.source === 'teacher' && !teacherMode) ? workSectionHtml(t, sub) : '';
  const sourceLabel = t.source === 'self' ? 'My task' : 'Classwork';
  const meta = '<div class="meta-row task-meta">' + statusBadge(t) + dueChip(t, S.snap.derived.now) + (t.subject ? '<span class="chip">' + esc(t.subject) + '</span>' : '') + '<span class="chip">' + icon('clock', 14) + fmtMin(t.estimateMin) + ' planned</span>' + (t.focusMinutes > 0 ? '<span class="chip chip-quiet">' + fmtMin(t.focusMinutes) + ' focused</span>' : '') + '</div>';
  const head = '<header class="modal-head task-head"><div class="task-head-top"><div class="task-head-main"><p class="eyebrow">' + sourceLabel + (t.subject ? ' · ' + esc(t.subject) : '') + '</p><h2 id="modal-title" class="modal-title">' + esc(t.title) + '</h2>' + meta + '</div><div class="task-head-actions">' + ((teacherMode || t.source === 'self') ? '<button type="button" class="btn btn-secondary btn-sm" data-action="openTaskEditFromModal" data-task-id="' + attr(t.id) + '">' + icon('edit', 15) + 'Edit task</button>' : '') + '<button type="button" class="icon-btn modal-close" data-action="closeModal" aria-label="Close task">' + icon('x', 22) + '</button></div></div></header>';
  let footer = '<div class="modal-foot"><button type="button" class="btn btn-ghost" data-action="closeModal">Close</button><div class="foot-right">';
  if (teacherMode) footer += '<button type="button" class="btn btn-danger-ghost" data-action="deleteTask" data-task-id="' + attr(t.id) + '">' + icon('trash', 16) + 'Delete</button><button type="button" class="btn btn-primary" data-action="openTaskEditFromModal" data-task-id="' + attr(t.id) + '">' + icon('edit', 18) + 'Edit task</button>';
  else {
    if (t.source === 'self') footer += '<button type="button" class="btn btn-secondary" data-action="toggleSelfDone" data-task-id="' + attr(t.id) + '">' + (t.status === 'done' ? 'Reopen task' : 'Mark as done') + '</button><button type="button" class="btn btn-danger-ghost" data-action="deleteTask" data-task-id="' + attr(t.id) + '">' + icon('trash', 16) + 'Delete</button>';
    footer += '<button type="button" class="btn btn-primary btn-lg" data-action="openSessionSetup" data-task-id="' + attr(t.id) + '">' + icon('play', 18) + 'Start focus</button>';
  }
  footer += '</div></div>';
  return '<div class="modal-backdrop" data-backdrop="1"><section class="modal modal-xl task-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1">' + head + '<div class="modal-body">' + loopTabs + learnContent + work + '</div>' + footer + '</section></div>';
}
function taskTabContent(t, tab, teacherMode, cards, raw) {
  const now = S.snap.derived.now;
  const learn = t.learn || { explanation: '', workedExample: '', practice: '' };
  if (tab === 'learn') {
    const hasAny = learn.explanation || learn.workedExample || learn.practice;
    let html = '';
    if (hasAny) {
      if (learn.explanation) html += '<div class="lesson-block"><p class="lesson-label">The idea</p><p class="lesson-text">' + nl2br(learn.explanation) + '</p></div>';
      if (learn.workedExample) html += '<div class="lesson-block worked"><p class="lesson-label">' + icon('spark', 16) + 'Worked example</p><p class="lesson-text">' + nl2br(learn.workedExample) + '</p></div>';
      if (learn.faded && learn.faded.length) {
        html += '<div class="faded-practice"><p class="lesson-label">' + icon('target', 16) + 'Practice with less help</p><p class="form-hint">Try the same skill with less help each time. The support fades, so the thinking becomes yours.</p>' + learn.faded.map((f, i) => '<div class="faded-step"><p class="faded-step-label">Step ' + (i + 1) + ' · ' + (i === 0 ? 'With support' : i === 1 ? 'Less support' : 'On your own') + '</p><p class="faded-prompt">' + esc(f.prompt) + '</p>' + (f.hint && i < 2 ? (i === 0 ? '<p class="faded-hint">' + icon('spark', 14) + 'Hint: ' + esc(f.hint) + '</p>' : '<details class="faded-details"><summary>Show hint</summary><p>' + esc(f.hint) + '</p></details>') : '') + '</div>').join('') + (!teacherMode ? '<button type="button" class="btn ' + (t.progress.fadedDoneAt ? 'btn-secondary' : 'btn-primary') + ' btn-sm" data-action="toggleLearn" data-task-id="' + attr(t.id) + '" data-phase="faded" data-done="' + (t.progress.fadedDoneAt ? '0' : '1') + '" data-focus-key="faded-done">' + icon('check', 15) + (t.progress.fadedDoneAt ? 'Practice done' : 'I tried the practice') + '</button>' : '') + '</div>';
      }
      if (learn.practice) html += '<div class="lesson-block practice"><p class="lesson-label">Your turn</p><p class="lesson-text">' + nl2br(learn.practice) + '</p>' + (!teacherMode ? '<button type="button" class="btn ' + (t.progress.practiceDoneAt ? 'btn-secondary' : 'btn-primary') + ' btn-sm" data-action="toggleLearn" data-task-id="' + attr(t.id) + '" data-phase="practice" data-done="' + (t.progress.practiceDoneAt ? '0' : '1') + '" data-focus-key="practice-done">' + icon('check', 15) + (t.progress.practiceDoneAt ? 'Practice done' : 'I did the practice') + '</button>' : '') + '</div>';
      if (!teacherMode) html += '<div class="lesson-foot"><button type="button" class="btn ' + (t.progress.learnDoneAt ? 'btn-secondary' : 'btn-primary') + '" data-action="toggleLearn" data-task-id="' + attr(t.id) + '" data-phase="learn" data-done="' + (t.progress.learnDoneAt ? '0' : '1') + '" data-focus-key="learn-done">' + icon('check', 16) + (t.progress.learnDoneAt ? 'Lesson read' : 'I have read this') + '</button><button type="button" class="btn btn-ghost btn-sm" data-action="openTaskEditFromModal" data-task-id="' + attr(t.id) + '">' + icon('edit', 15) + (teacherMode ? 'Edit lesson' : 'Edit lesson notes') + '</button></div>';
    } else {
      html += emptyState(teacherMode ? 'No lesson note yet.' : 'No lesson note yet.', 'A short explanation and one worked example are enough. Keep it to a few lines.', '<button type="button" class="btn btn-secondary" data-action="openTaskEditFromModal" data-task-id="' + attr(t.id) + '">' + icon('edit', 16) + 'Add lesson note</button>', 'book');
    }
    if ((t.resources || []).length) {
      html += '<div class="resources-block"><p class="eyebrow">Resources</p><ul class="resource-list">' + t.resources.map(r => '<li class="resource-row">' + icon(r.url ? 'link' : 'file', 17) + '<span class="resource-title">' + esc(r.title) + '</span>' + (r.url ? '<button type="button" class="btn btn-quiet btn-sm" data-action="openResource" data-task-id="' + attr(t.id) + '" data-resource-id="' + attr(r.id) + '">Open link ' + icon('external', 14) + '</button>' : '<button type="button" class="btn btn-quiet btn-sm" data-action="saveResource" data-task-id="' + attr(t.id) + '" data-resource-id="' + attr(r.id) + '">Save file ' + (r.fileSize ? '<small>(' + esc(fmtFileSize(r.fileSize)) + ')</small>' : '') + '</button>') + '</li>').join('') + '</ul></div>';
    }
    if (t.lastRecallNote || t.lastTeachBack) {
      html += '<div class="recall-notes lesson-recall"><p class="eyebrow">From your last focus session</p><div class="recall-note"><p class="recall-note-label">What I remember</p><p>' + esc(t.lastRecallNote || 'No note.') + '</p></div>' + (t.lastTeachBack ? '<div class="recall-note"><p class="recall-note-label">Teach it back</p><p>' + esc(t.lastTeachBack) + '</p></div>' : '') + '</div>';
    }
    return html;
  }
  if (tab === 'practise') {
    let html = '<div class="section-subhead"><h3 class="subhead-title">Steps and time</h3><button type="button" class="btn btn-ghost btn-sm" data-action="openTaskEditFromModal" data-task-id="' + attr(t.id) + '">' + icon('edit', 15) + 'Edit steps</button></div>';
    if (t.stepsTotal) {
      html += '<ul class="step-list">' + t.steps.map(s => '<li class="step-item' + (s.done ? ' is-done' : '') + '"><button type="button" role="checkbox" aria-checked="' + s.done + '" class="step-check" data-action="toggleStep" data-task-id="' + attr(t.id) + '" data-step-id="' + attr(s.id) + '" data-done="' + (s.done ? '0' : '1') + '" data-focus-key="step-' + attr(s.id) + '" aria-label="' + attr((s.done ? 'Mark not done: ' : 'Mark done: ') + s.title) + '">' + (s.done ? icon('check', 15) : '') + '</button><span class="step-title">' + esc(s.title) + '</span><span class="step-est">' + fmtMin(s.estimateMin) + '</span></li>').join('') + '</ul>';
    } else {
      html += '<div class="inline-empty"><p>No steps yet. Big tasks get easier when you break them into small ones.</p><button type="button" class="btn btn-secondary btn-sm" data-action="openTaskEditFromModal" data-task-id="' + attr(t.id) + '">Add steps</button></div>';
    }
    const est = t.estimateMin || 0, act = t.focusMinutes || 0, max = Math.max(est, act, 1);
    let compareCopy;
    if (t.sessionCount === 0) compareCopy = 'You planned ' + fmtMin(est) + '. No focus time yet. Start when you are ready.';
    else if (Math.round(act) === Math.round(est)) compareCopy = 'You planned ' + fmtMin(est) + ' and have focused ' + fmtMin(act) + ' across ' + t.sessionCount + (t.sessionCount === 1 ? ' session' : ' sessions') + '. That matches your plan.';
    else if (act > est) compareCopy = 'You planned ' + fmtMin(est) + ' and have focused ' + fmtMin(act) + ' across ' + t.sessionCount + (t.sessionCount === 1 ? ' session' : ' sessions') + '. That is ' + fmtMin(act - est) + ' more than planned. Big tasks often take longer.';
    else compareCopy = 'You planned ' + fmtMin(est) + ' and have focused ' + fmtMin(act) + ' across ' + t.sessionCount + (t.sessionCount === 1 ? ' session' : ' sessions') + '. That is ' + fmtMin(est - act) + ' less than planned so far. ' + fmtMin(est - act) + ' still to go, or stop when the thinking is done.';
    html += '<div class="compare-card"><p class="eyebrow">Plan and real time</p><p class="compare-copy">' + esc(compareCopy) + '</p><div class="compare-row"><span>Estimate</span><div class="compare-track"><div class="compare-fill is-estimate" style="width:' + Math.max(3, Math.round(est / max * 100)) + '%"></div></div><strong>' + fmtMin(est) + '</strong></div><div class="compare-row"><span>Focused</span><div class="compare-track"><div class="compare-fill is-focus" style="width:' + Math.max(act > 0 ? 3 : 0, Math.round(act / max * 100)) + '%"></div></div><strong>' + fmtMin(act) + '</strong></div></div>';
    if (learn.practice) html += '<div class="lesson-block practice"><p class="lesson-label">Practice prompt</p><p class="lesson-text">' + nl2br(learn.practice) + '</p>' + (!teacherMode ? '<button type="button" class="btn ' + (t.progress.practiceDoneAt ? 'btn-secondary' : 'btn-primary') + ' btn-sm" data-action="toggleLearn" data-task-id="' + attr(t.id) + '" data-phase="practice" data-done="' + (t.progress.practiceDoneAt ? '0' : '1') + '" data-focus-key="practice-done">' + icon('check', 15) + (t.progress.practiceDoneAt ? 'Practice done' : 'I did the practice') + '</button>' : '') + '</div>';
    return html;
  }
  if (tab === 'recall') {
    let html = '<div class="recall-intro"><div><p class="eyebrow">Active recall</p><h3 class="subhead-title">Close the book. Try to remember.</h3><p class="section-copy">' + (cards.length ? t.cardsTotal + (t.cardsTotal === 1 ? ' card' : ' cards') + ' · ' + t.dueCardsCount + ' due now · ' + t.mistakesCount + ' to fix' : 'No flashcards yet.') + '</p></div><div class="recall-actions">' + (cards.length ? '<button type="button" class="btn btn-primary" data-action="startReviewFromTask" data-task-id="' + attr(t.id) + '" data-mode="' + (t.dueCardsCount ? 'assignmentDue' : 'assignmentAll') + '">' + icon('play', 17) + (t.dueCardsCount ? 'Review ' + t.dueCardsCount + ' due' : 'Review cards') + '</button>' : '') + '<button type="button" class="btn btn-secondary" data-action="addCardFromTask" data-task-id="' + attr(t.id) + '">' + icon('plus', 17) + 'Add flashcard</button></div></div>';
    if (cards.length) html += '<ul class="card-list">' + cards.slice(0, 5).map(c => '<li class="card-mini"><span class="card-mini-front">' + esc(c.front) + '</span><span class="due-pill' + (c.progress.mistake ? ' is-mistake' : '') + '">' + (c.progress.mistake ? 'Mistake · ' : '') + esc(fmtReviewDue(c.progress.dueAt, now)) + '</span></li>').join('') + '</ul>' + (cards.length > 5 ? '<p class="form-hint">And ' + (cards.length - 5) + ' more in the Space tab.</p>' : '');
    if (t.lastRecallNote || t.lastTeachBack) {
      html += '<div class="recall-notes"><p class="eyebrow">From your last focus session</p><div class="recall-note"><p class="recall-note-label">What I remember</p><p>' + esc(t.lastRecallNote || 'No note.') + '</p></div>' + (t.lastTeachBack ? '<div class="recall-note"><p class="recall-note-label">Teach it back</p><p>' + esc(t.lastTeachBack) + '</p></div>' : '') + '</div>';
    } else {
      html += '<p class="recall-placeholder">After a focus session, your “what do I remember” note lands here. It goes with your next submission.</p>';
    }
    return html;
  }
  // space
  let html = '<div class="space-intro"><div><p class="eyebrow">Review over time</p><h3 class="subhead-title">Come back at 1, 3, 7, 16, 35 and 60 days.</h3><p class="section-copy">Good moves a card one step along. Easy moves it further. Hard brings it back sooner. A missed card returns in 10 minutes and joins <strong>Mistakes to fix</strong>.</p></div><button type="button" class="btn btn-secondary" data-action="addCardFromTask" data-task-id="' + attr(t.id) + '">' + icon('plus', 17) + 'Add flashcard</button></div>';
    html += '<div class="space-timeline" aria-label="Review intervals">' + [['1', 'day'], ['3', 'days'], ['7', 'days'], ['16', 'days'], ['35', 'days'], ['60', 'days']].map(x => '<div class="space-step"><span class="space-dot"></span><strong>' + x[0] + '</strong><small>' + x[1] + '</small></div>').join('') + '</div>';
    if (cards.length) html += '<ul class="card-admin-list">' + cards.map(c => '<li class="card-admin-row"><div class="card-admin-copy"><p class="card-admin-front">' + esc(c.front) + '</p><p class="card-admin-back">' + esc(c.back) + '</p></div><div class="card-admin-meta">' + stageDots(c) + '<span class="due-pill' + (c.progress.mistake ? ' is-mistake' : '') + '">' + (c.progress.mistake ? 'Mistake · ' : '') + esc(fmtReviewDue(c.progress.dueAt, now)) + '</span>' + (teacherMode || c.source === 'student' ? '<button type="button" class="icon-btn" data-action="editCardFromTask" data-task-id="' + attr(t.id) + '" data-card-id="' + attr(c.id) + '" aria-label="Edit card"><span>' + icon('edit', 16) + '</span></button>' : '') + '</div></li>').join('') + '</ul>';
    else html += '<div class="inline-empty"><p>No flashcards yet. Add one small question to start the reviews over time.</p><button type="button" class="btn btn-primary btn-sm" data-action="addCardFromTask" data-task-id="' + attr(t.id) + '">Add first flashcard</button></div>';
    return html;
}
function workSectionHtml(t, sub) {
  const now = S.snap.derived.now;
  let html = '<section class="work-section" aria-label="Your work"><div class="section-subhead"><h3 class="subhead-title">Your work</h3>' + (t.mark ? '<span class="badge is-' + statusClass(t.status) + '">' + esc(t.statusLabel) + '</span>' : '') + '</div>';
  if (sub && t.feedbackAt) {
    html += '<div class="feedback-banner is-' + (t.mark === 'done' ? 'done' : 'warn') + '"><div class="feedback-top">' + icon(t.mark === 'done' ? 'check' : 'rotate', 18) + '<strong>' + (t.mark === 'done' ? 'Marked done' : 'Needs another look') + '</strong><span>' + esc(fmtDate(t.feedbackAt, { weekday: 'short', day: 'numeric', month: 'short' })) + '</span></div><p class="feedback-text">' + esc(t.feedback) + '</p><p class="feedback-next"><span>Next step</span>' + esc(t.nextStep) + '</p>' + (t.nextRevisionAt ? '<p class="feedback-revision">' + icon('rotate', 14) + 'Next revision: <strong>' + esc(fmtDate(t.nextRevisionAt, { weekday: 'short', day: 'numeric', month: 'short' })) + '</strong></p>' : '') + '</div>';
  } else if (t.status === 'submitted') {
    html += '<p class="soft-note">' + icon('clock', 16) + 'Sent ' + esc(fmtDateTime(t.submittedAt)) + '. Waiting for feedback.</p>';
  }
  if (sub && sub.feedbackHistory && sub.feedbackHistory.length) {
    const last = sub.feedbackHistory[sub.feedbackHistory.length - 1];
    html += '<details class="older-feedback"><summary>Earlier feedback</summary><p><strong>' + (last.mark === 'done' ? 'Done' : 'Needs another look') + ':</strong> ' + esc(last.feedback) + ' <span class="muted-copy">Next step: ' + esc(last.nextStep) + '</span></p></details>';
  }
  if (sub) {
    html += '<div class="submitted-preview"><p class="eyebrow">' + (t.status === 'done' ? 'Your submitted work' : 'Last submission') + '</p>' + (sub.text ? '<div class="work-text">' + nl2br(sub.text) + '</div>' : '<p class="muted-copy">No typed text. You sent a file.</p>') + (sub.fileName ? '<div class="file-chip">' + icon('file', 17) + '<div><strong>' + esc(sub.fileName) + '</strong><small>' + esc(fmtFileSize(sub.fileSize)) + '</small></div></div>' : '') + '</div>';
  }
  const draft = Object.prototype.hasOwnProperty.call(UI.workDraft, t.id) ? UI.workDraft[t.id] : (sub ? sub.text : '');
  const file = UI.workFile;
  let fileChip = '';
  if (file && file.data) fileChip = '<div class="file-chip">' + icon('file', 17) + '<div><strong>' + esc(file.name) + '</strong><small>' + esc(fmtFileSize(file.size)) + ' · new file</small></div><button type="button" class="btn btn-quiet btn-sm" data-action="removeWorkFile">Remove</button></div>';
  else if (sub && sub.fileName && !(file && file.removed)) fileChip = '<div class="file-chip">' + icon('file', 17) + '<div><strong>' + esc(sub.fileName) + '</strong><small>' + esc(fmtFileSize(sub.fileSize)) + ' · sent with your last submission</small></div><button type="button" class="btn btn-quiet btn-sm" data-action="removeWorkFile">Remove</button></div>';
  const submitLabel = !sub ? 'Submit work' : (t.mark === 'done' ? 'Send a new version' : 'Update submission');
  const hint = !sub ? 'Aim for one clear answer. You can update it until it is marked done.' : (t.mark === 'done' ? 'Your teacher marked this done. Send a new version only if you want to.' : 'You can improve your answer and send it again.');
  html += '<form class="work-form" data-form="submitWork" data-task-id="' + attr(t.id) + '" novalidate><div class="field"><label for="work-text">Your answer</label><textarea class="textarea" id="work-text" name="text" rows="6" maxlength="30000" placeholder="Write your answer here. One clear paragraph is enough." data-input="workText" data-task-id="' + attr(t.id) + '">' + esc(draft) + '</textarea></div>' +
    '<div class="file-row"><label class="btn btn-secondary btn-sm file-label">' + icon('file', 16) + 'Attach a file<input class="sr-only" type="file" data-change="workFile" aria-label="Attach a file"></label><span class="file-hint">One file, up to 20 MB.</span></div>' + fileChip +
    '<p class="form-hint">' + (t.lastRecallNote ? 'Your last recall note and teach-back will travel with this work.' : 'Tip: start a focus session first. Its recall notes come with your work.') + '</p><p class="form-error" role="alert" hidden></p><div class="form-actions"><button type="submit" class="btn btn-primary" data-focus-key="submit-work">' + submitLabel + '</button><span class="form-hint">' + hint + '</span></div></form></section>';
  return html;
}
function emptyModalHtml(title, text) {
  return '<div class="modal-backdrop" data-backdrop="1"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1"><header class="modal-head"><div><h2 id="modal-title" class="modal-title">' + esc(title) + '</h2></div><button type="button" class="icon-btn modal-close" data-action="closeModal" aria-label="Close">' + icon('x', 22) + '</button></header><div class="modal-body"><p class="section-copy">' + esc(text) + '</p></div><div class="modal-foot"><button type="button" class="btn btn-primary" data-action="closeModal">Close</button></div></section></div>';
}

/* ---------- task edit modal ---------- */
function openTaskEdit(opts) {
  const o = opts || {};
  let raw = o.taskId ? rawTask(o.taskId) : null;
  UI.taskEditResources = raw && raw.resources ? raw.resources.map(r => Object.assign({}, r)) : [];
  UI.resourceFile = null;
  let returnToTask = null;
  if (o.returnToTask) returnToTask = o.returnToTask;
  else if (UI.modal && UI.modal.type === 'task') returnToTask = { taskId: UI.modal.taskId, tab: UI.taskTab, teacherMode: !!UI.modal.teacherMode };
  openModal({ type: 'taskEdit', taskId: o.taskId || null, forTeacher: !!o.forTeacher, mode: o.mode || 'full', presetDate: o.presetDate || null, returnToTask: returnToTask });
}
function taskEditModalHtml() {
  const m = UI.modal; if (!m) return '';
  const existing = m.taskId ? rawTask(m.taskId) : null;
  const t = m.taskId ? taskById(m.taskId) : null;
  const learn = existing ? existing.learn : { explanation: '', workedExample: '', practice: '', faded: [] };
  const full = m.mode === 'full';
  const isTeacher = !!m.forTeacher;
  const title = !existing ? (isTeacher ? 'New assignment' : 'New task') : (full ? (isTeacher ? 'Edit assignment' : 'Edit task') : 'Lesson notes and steps');
  const steps = existing && existing.steps && existing.steps.length ? existing.steps : [{ id: '', title: '', estimateMin: 10 }];
  const stepRows = steps.map(s => stepEditRowHtml(s)).join('');
  const resources = UI.taskEditResources.map(r => '<li class="resource-row"><span class="resource-id" data-resource-row="' + attr(r.id) + '">' + icon(r.url ? 'link' : 'file', 17) + '<span class="resource-title">' + esc(r.title) + '</span>' + (r.url ? '<small class="muted-copy">' + esc(hostOfUrl(r.url)) + '</small>' : '<small class="muted-copy">' + esc(fmtFileSize(r.fileSize || 0)) + '</small>') + '<button type="button" class="btn btn-quiet btn-sm" data-action="removeEditResource" data-resource-id="' + attr(r.id) + '">Remove</button></span></li>').join('');
  const resFile = UI.resourceFile ? '<div class="file-chip" id="resource-file-chip">' + icon('file', 17) + '<div><strong>' + esc(UI.resourceFile.name) + '</strong><small>' + esc(fmtFileSize(UI.resourceFile.size)) + ' · new file</small></div><button type="button" class="btn btn-quiet btn-sm" data-action="removeResourceFile">Remove</button></div>' : '<div id="resource-file-chip"></div>';
  const dueVal = existing && existing.dueAt != null ? localDatetimeValue(existing.dueAt) : (m.presetDate ? localDatetimeValue(m.presetDate) : '');
  return '<div class="modal-backdrop" data-backdrop="1"><section class="modal modal-xl" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1">' +
    '<header class="modal-head"><div><p class="eyebrow">' + (isTeacher ? 'Teacher' : 'Student') + ' · ' + (existing ? 'Edit' : 'New') + '</p><h2 id="modal-title" class="modal-title">' + title + '</h2></div><button type="button" class="icon-btn modal-close" data-action="closeModal" aria-label="Close">' + icon('x', 22) + '</button></header>' +
    '<form class="modal-form" data-form="taskEdit" novalidate><div class="modal-body">' +
    (m.mode === 'learning' ? '<p class="soft-note">' + icon('book', 17) + 'Add a short explanation, one worked example and a practice prompt. Then break the task into small steps.</p>' : '') +
    (full ? '<div class="field"><label for="te-title">Title</label><input class="input input-lg" id="te-title" name="title" type="text" maxlength="160" value="' + attr(existing ? existing.title : '') + '" placeholder="What is this work about?" data-autofocus required></div>' +
      '<div class="form-row form-row-3"><div class="field"><label for="te-subject">Subject <span class="label-quiet">(optional)</span></label><input class="input" id="te-subject" name="subject" type="text" maxlength="60" value="' + attr(existing ? existing.subject : '') + '" placeholder="English Literature"></div>' +
      '<div class="field"><label for="te-due">Due <span class="label-quiet">(optional)</span></label><input class="input" id="te-due" name="dueAt" type="datetime-local" value="' + attr(dueVal) + '" data-input="duePreview"><p class="form-hint" id="due-preview">' + (dueVal ? 'Shown as ' + esc(fmtDateTime(new Date(dueVal).getTime())) : 'No due date') + '</p></div>' +
      '<div class="field"><label for="te-priority">Priority</label><select class="select" id="te-priority" name="priority"><option value="low"' + (existing && existing.priority === 'low' ? ' selected' : '') + '>Low</option><option value="normal"' + (!existing || existing.priority === 'normal' ? ' selected' : '') + '>Normal</option><option value="high"' + (existing && existing.priority === 'high' ? ' selected' : '') + '>High</option></select></div></div>' +
      '<div class="field"><label for="te-instructions">Instructions <span class="label-quiet">(optional)</span></label><textarea class="textarea" id="te-instructions" name="instructions" rows="3" maxlength="6000" placeholder="What exactly needs to be done?">' + esc(existing ? existing.instructions : '') + '</textarea></div>' : '') +
    '<fieldset class="editor-section"><legend>Learning loop</legend><p class="form-hint">Keep each part short. A few clear lines beat a wall of text.</p>' +
      '<div class="field"><label for="te-explanation">The idea <span class="label-quiet">(short explanation)</span></label><textarea class="textarea" id="te-explanation" name="explanation" rows="3" maxlength="4000" placeholder="Three or four sentences that explain the main idea."' + (m.mode === 'learning' ? ' data-autofocus' : '') + '>' + esc(learn.explanation) + '</textarea></div>' +
      '<div class="field"><label for="te-worked">Worked example</label><textarea class="textarea" id="te-worked" name="workedExample" rows="4" maxlength="5000" placeholder="Show one example, step by step.">' + esc(learn.workedExample) + '</textarea></div>' +
      '<div class="field"><label for="te-practice">Your turn <span class="label-quiet">(practice prompt)</span></label><textarea class="textarea" id="te-practice" name="practice" rows="2" maxlength="3000" placeholder="One small question or task to try next.">' + esc(learn.practice) + '</textarea></div>' +
      '<div class="faded-editor"><p class="field-label">Practice with less help <span class="label-quiet">(optional, up to 3 steps)</span></p><p class="form-hint">Step 1 shows a hint. Step 2 hides it behind a button. Step 3 is on their own.</p>' + [0, 1, 2].map(i => { const f = (learn.faded && learn.faded[i]) || { prompt: '', hint: '' }; return '<div class="faded-edit-row"><label class="sr-only" for="faded-prompt-' + i + '">Practice step ' + (i + 1) + ' prompt</label><input class="input" id="faded-prompt-' + i + '" name="fadedPrompt" type="text" maxlength="1200" value="' + attr(f.prompt) + '" placeholder="Step ' + (i + 1) + ' prompt"><label class="sr-only" for="faded-hint-' + i + '">Hint for step ' + (i + 1) + '</label><input class="input" id="faded-hint-' + i + '" name="fadedHint" type="text" maxlength="800" value="' + attr(f.hint) + '" placeholder="Hint (optional)"></div>'; }).join('') + '</div></fieldset>' +
    '<fieldset class="editor-section"><legend>Steps and estimate</legend><p class="form-hint">Small steps make a big task feel possible. Add minutes to each step.</p><div id="steps-editor" class="steps-editor">' + stepRows + '</div><button type="button" class="btn btn-secondary btn-sm" data-action="addStepRow">' + icon('plus', 16) + 'Add step</button>' +
      '<div class="field field-narrow" id="te-estimate-field"' + (steps.some(s => s.title && s.title.trim()) ? ' hidden' : '') + '><label for="te-estimate">Overall estimate if there are no steps</label><div class="input-suffix"><input class="input" id="te-estimate" name="estimateMin" type="number" min="1" max="600" value="' + (existing ? existing.estimateMin : 25) + '"><span>minutes</span></div></div></fieldset>' +
    (full ? '<fieldset class="editor-section"><legend>Resources <span class="label-quiet">(optional)</span></legend><ul class="resource-list" id="edit-resource-list">' + (resources || '<li class="resource-empty">No resources yet.</li>') + '</ul>' +
      '<div class="form-row form-row-resource"><div class="field"><label for="res-title">Link name <span class="label-quiet">(optional)</span></label><input class="input" id="res-title" type="text" maxlength="120" placeholder="BBC Bitesize guide"></div><div class="field"><label for="res-url">Link address</label><input class="input" id="res-url" type="text" inputmode="url" placeholder="https://www.bbc.co.uk/bitesize"></div></div>' +
      '<div class="file-row"><label class="btn btn-secondary btn-sm file-label">' + icon('file', 16) + 'Attach a resource file<input class="sr-only" type="file" data-change="resourceFile" aria-label="Attach a resource file"></label><span class="file-hint">One file, up to 20 MB.</span></div>' + resFile + '</fieldset>' : '') +
    '<p class="form-error" role="alert" hidden></p></div>' +
    '<div class="modal-foot"><button type="button" class="btn btn-ghost" data-action="closeModal">Cancel</button><button type="submit" class="btn btn-primary">' + (existing ? 'Save changes' : (isTeacher ? 'Create assignment' : 'Add task')) + '</button></div></form></section></div>';
}
let stepRowSeq = 0;
function stepEditRowHtml(s) {
  const key = s.id || ('new-' + (++stepRowSeq));
  return '<div class="step-edit-row" data-step-id="' + attr(s.id || '') + '"><span class="step-grip" aria-hidden="true">' + icon('check', 15) + '</span><label class="sr-only" for="step-title-' + attr(key) + '">Step</label><input class="input" id="step-title-' + attr(key) + '" name="stepTitle" type="text" maxlength="160" value="' + attr(s.title || '') + '" placeholder="One small step"><label class="sr-only" for="step-est-' + attr(key) + '">Minutes</label><input class="input step-est" id="step-est-' + attr(key) + '" name="stepEstimate" type="number" min="1" max="600" value="' + (s.estimateMin || 10) + '" aria-label="Estimated minutes"><button type="button" class="icon-btn" data-action="removeStepRow" aria-label="Remove step">' + icon('x', 18) + '</button></div>';
}

/* ---------- lesson editor (teacher/parent) ---------- */
function lessonEditorQuestionData(q) {
  if (!q) return '';
  if (q.type === 'numeric') return String(q.answer != null ? q.answer : '') + (Number(q.tolerance) > 0 ? '\n' + q.tolerance : '');
  if (q.type === 'choice') return (q.options || []).map((o, i) => (i === (q.answer || 0) ? '* ' : '') + o).join('\n');
  if (q.type === 'written') return (q.keyPoints || []).map(k => [k.label].concat(k.any || []).join(' | ')).join('\n');
  return (q.accept || []).join('\n');
}
function lessonEditorStepHtml(i, step) {
  const s = step || {};
  const q = s.question || {};
  const type = q.type || 'typed';
  const opts = [['typed', 'Typed answer'], ['numeric', 'Numeric answer'], ['choice', 'Multiple choice'], ['written', 'Short written (mark scheme)']];
  return '<fieldset class="editor-section lesson-edit-step"><legend>Step ' + (i + 1) + '</legend>' +
    '<div class="form-row"><div class="field"><label for="ls-title-' + i + '">Step title</label><input class="input" id="ls-title-' + i + '" name="stepTitle' + i + '" type="text" maxlength="140" value="' + attr(s.title || '') + '" placeholder="For example: Balance the equation"></div>' +
    '<div class="field"><label for="ls-type-' + i + '">Question type</label><select class="select" id="ls-type-' + i + '" name="stepType' + i + '">' + opts.map(o => '<option value="' + o[0] + '"' + (type === o[0] ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select></div></div>' +
    '<div class="field"><label for="ls-teach-' + i + '">Teaching text</label><textarea class="textarea" id="ls-teach-' + i + '" name="stepTeach' + i + '" rows="3" maxlength="4000" placeholder="Explain the idea clearly in a few sentences.">' + esc(s.teach || '') + '</textarea></div>' +
    '<div class="field"><label for="ls-example-' + i + '">Worked example</label><textarea class="textarea" id="ls-example-' + i + '" name="stepExample' + i + '" rows="3" maxlength="5000" placeholder="Show one example step by step.">' + esc(s.example || '') + '</textarea></div>' +
    '<div class="field"><label for="ls-prompt-' + i + '">Question prompt</label><textarea class="textarea" id="ls-prompt-' + i + '" name="stepPrompt' + i + '" rows="2" maxlength="2000" placeholder="Ask one question that checks this step.">' + esc(q.prompt || '') + '</textarea></div>' +
    '<div class="field"><label for="ls-data-' + i + '">Answer key <span class="label-quiet">(format depends on question type)</span></label><textarea class="textarea code-textarea" id="ls-data-' + i + '" name="stepData' + i + '" rows="3" maxlength="4000" spellcheck="false" placeholder="See the format guide above.">' + esc(lessonEditorQuestionData(q)) + '</textarea></div>' +
    '<div class="form-row form-row-3"><div class="field"><label for="ls-min-' + i + '">Key points needed <span class="label-quiet">(written only)</span></label><input class="input" id="ls-min-' + i + '" name="stepMinPoints' + i + '" type="number" min="1" max="8" value="' + (q.minPoints || '') + '"></div><div class="field"><label for="ls-why-' + i + '">Why the answer is right</label><input class="input" id="ls-why-' + i + '" name="stepWhy' + i + '" type="text" maxlength="600" value="' + attr(q.why || '') + '" placeholder="One line the student sees after checking."></div><div class="field"><label for="ls-reteach-' + i + '">Re-teach after a wrong answer</label><input class="input" id="ls-reteach-' + i + '" name="stepReteach' + i + '" type="text" maxlength="900" value="' + attr(q.reteach || '') + '" placeholder="Explain it a different way before the retry."></div></div></fieldset>';
}
function lessonEditModalHtml() {
  const m = UI.modal; if (!m) return '';
  const existing = m.lessonId ? ((S.snap.data.customLessons || []).find(l => l.id === m.lessonId) || null) : null;
  const steps = existing && existing.steps ? existing.steps : [];
  const count = Math.max(3, Math.min(6, steps.length));
  const levels = (window.OnTaskLessonBank && window.OnTaskLessonBank.LEVELS) || ['KS3', 'GCSE', 'A'];
  const labels = (window.OnTaskLessonBank && window.OnTaskLessonBank.LEVEL_LABELS) || { KS3: 'KS3', GCSE: 'GCSE', A: 'A level' };
  const finalQ = existing ? existing.finalCheck : null;
  const types = [['typed', 'Typed answer'], ['numeric', 'Numeric answer'], ['choice', 'Multiple choice'], ['written', 'Short written (mark scheme)']];
  const finalType = (finalQ && finalQ.type) || 'choice';
  let stepFields = ''; for (let i = 0; i < count; i++) stepFields += lessonEditorStepHtml(i, steps[i]);
  return '<div class="modal-backdrop" data-backdrop="1"><section class="modal modal-xl" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1"><header class="modal-head"><div><p class="eyebrow">Teacher · Lesson Lock</p><h2 id="modal-title" class="modal-title">' + (existing ? 'Edit class lesson' : 'New class lesson') + '</h2><p class="modal-sub">A real lesson: teach, worked example, a marked question, re-teach and retry, recap, final check.</p></div><button type="button" class="icon-btn modal-close" data-action="closeModal" aria-label="Close">' + icon('x', 22) + '</button></header>' +
    '<form class="modal-form" data-form="lessonEdit" novalidate><input type="hidden" name="lessonId" value="' + attr(m.lessonId || '') + '"><div class="modal-body">' +
    '<div class="form-row"><div class="field"><label for="le-title">Title</label><input class="input input-lg" id="le-title" name="title" type="text" maxlength="160" value="' + attr(existing ? existing.title : '') + '" placeholder="For example: The water cycle" data-autofocus required></div><div class="field field-narrow"><label for="le-level">Level</label><select class="select" id="le-level" name="level">' + levels.map(lv => '<option value="' + attr(lv) + '"' + ((existing ? existing.level : 'GCSE') === lv ? ' selected' : '') + '>' + esc(labels[lv] || lv) + '</option>').join('') + '</select></div></div>' +
    '<div class="form-row form-row-3"><div class="field"><label for="le-subject">Subject</label><input class="input" id="le-subject" name="subject" type="text" maxlength="60" value="' + attr(existing ? existing.subject : '') + '" placeholder="Biology"></div><div class="field"><label for="le-keywords">Topic words <span class="label-quiet">(search keywords)</span></label><input class="input" id="le-keywords" name="keywords" type="text" maxlength="400" value="' + attr(existing ? (existing.keywords || []).join(', ') : '') + '" placeholder="water cycle, evaporation, condensation"></div><div class="field"><label for="le-min">Minutes</label><input class="input" id="le-min" name="estimatedMin" type="number" min="3" max="90" value="' + (existing ? existing.estimatedMin : 12) + '"></div></div>' +
    '<div class="field"><label for="le-summary">Short description</label><input class="input" id="le-summary" name="summary" type="text" maxlength="400" value="' + attr(existing ? existing.summary : '') + '" placeholder="What will the student understand by the end?"></div>' +
    '<div class="notice lesson-format-guide"><strong>Answer key formats</strong><ul><li><b>Typed:</b> one accepted answer per line. Leave out trailing punctuation and list clear variants.</li><li><b>Numeric:</b> the correct number on line 1. Optional tolerance on line 2 (for example 0.01).</li><li><b>Multiple choice:</b> one option per line. Put <code>*</code> before the correct option.</li><li><b>Short written:</b> one mark-scheme point per line as <code>Point | keyword | synonym</code>. Set how many points are needed.</li></ul></div>' +
    stepFields +
    '<fieldset class="editor-section lesson-edit-final"><legend>Recap and final check</legend><div class="field"><label for="le-recap">Recap points <span class="label-quiet">(one per line)</span></label><textarea class="textarea" id="le-recap" name="recapPoints" rows="3" maxlength="2000" placeholder="One key idea per line.">' + esc(existing && existing.recap ? (existing.recap.points || []).join('\n') : '') + '</textarea></div>' +
      '<div class="field"><label for="le-final-prompt">Final check prompt</label><textarea class="textarea" id="le-final-prompt" name="finalPrompt" rows="2" maxlength="2000" placeholder="One question that checks the whole lesson.">' + esc(finalQ ? finalQ.prompt : '') + '</textarea></div>' +
      '<div class="form-row"><div class="field"><label for="le-final-type">Question type</label><select class="select" id="le-final-type" name="finalType">' + types.map(o => '<option value="' + o[0] + '"' + (finalType === o[0] ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select></div><div class="field"><label for="le-final-min">Key points needed <span class="label-quiet">(written only)</span></label><input class="input" id="le-final-min" name="finalMinPoints" type="number" min="1" max="8" value="' + (finalQ && finalQ.minPoints ? finalQ.minPoints : '') + '"></div></div>' +
      '<div class="field"><label for="le-final-data">Final answer key</label><textarea class="textarea code-textarea" id="le-final-data" name="finalData" rows="2" maxlength="3000" spellcheck="false">' + esc(lessonEditorQuestionData(finalQ)) + '</textarea></div>' +
      '<div class="form-row"><div class="field"><label for="le-final-why">Why it is right</label><input class="input" id="le-final-why" name="finalWhy" type="text" maxlength="600" value="' + attr(finalQ ? finalQ.why : '') + '"></div><div class="field"><label for="le-final-reteach">Re-teach after a wrong answer</label><input class="input" id="le-final-reteach" name="finalReteach" type="text" maxlength="900" value="' + attr(finalQ ? finalQ.reteach : '') + '"></div></div></fieldset>' +
    '<p class="form-error" role="alert" hidden></p></div><div class="modal-foot"><button type="button" class="btn btn-ghost" data-action="closeModal">Cancel</button><button type="submit" class="btn btn-primary">' + (existing ? 'Save lesson' : 'Create lesson') + '</button></div></form></section></div>';
}

/* ---------- flashcard editor ---------- */
function openCardEditor(assignmentId, cardId, teacherMode) {
  const card = cardId ? cardById(cardId) : null;
  openModal({ type: 'cardEdit', assignmentId: assignmentId, cardId: cardId || null, teacherMode: !!teacherMode, returnToTask: { taskId: assignmentId, tab: UI.taskTab || 'recall', teacherMode: !!teacherMode }, front: card ? card.front : '', back: card ? card.back : '', reason: card ? (card.reason || '') : '' });
}
function cardEditModalHtml() {
  const m = UI.modal; if (!m) return '';
  const t = taskById(m.assignmentId);
  const card = m.cardId ? cardById(m.cardId) : null;
  const title = card ? 'Edit flashcard' : 'Add a flashcard';
  return '<div class="modal-backdrop" data-backdrop="1"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1"><header class="modal-head"><div><p class="eyebrow">' + esc(t ? t.title : 'Flashcard') + '</p><h2 id="modal-title" class="modal-title">' + title + '</h2></div><button type="button" class="icon-btn modal-close" data-action="closeModal" aria-label="Close">' + icon('x', 22) + '</button></header>' +
    '<form class="modal-form" data-form="cardEdit" novalidate><div class="modal-body">' +
    '<p class="section-copy">One small question on the front. One clear answer on the back. Keep it short enough to remember.</p>' +
    '<input type="hidden" name="assignmentId" value="' + attr(m.assignmentId) + '"><input type="hidden" name="cardId" value="' + attr(m.cardId || '') + '">' +
    '<div class="field"><label for="card-front">Question or prompt</label><textarea class="textarea" id="card-front" name="front" rows="3" maxlength="600" placeholder="What does the Inspector mean by “we are members of one body”?" data-autofocus required>' + esc(card ? card.front : '') + '</textarea></div>' +
    '<div class="field"><label for="card-back">Answer</label><textarea class="textarea" id="card-back" name="back" rows="3" maxlength="1500" placeholder="Everyone is connected. What one person does affects others." required>' + esc(card ? card.back : '') + '</textarea></div>' +
    '<div class="field"><label for="card-reason">Why is this right? <span class="label-quiet">(optional, shown after the answer)</span></label><textarea class="textarea" id="card-reason" name="reason" rows="2" maxlength="1200" placeholder="One short line that explains why the answer is right.">' + esc(card ? (card.reason || '') : '') + '</textarea></div>' +
    '<p class="form-error" role="alert" hidden></p></div><div class="modal-foot"><button type="button" class="btn btn-ghost" data-action="closeModal">Cancel</button>' + (card ? '<button type="button" class="btn btn-danger-ghost" data-action="deleteCard" data-card-id="' + attr(card.id) + '">Delete card</button>' : '') + '<button type="submit" class="btn btn-primary">' + (card ? 'Save card' : 'Add flashcard') + '</button></div></form></section></div>';
}

/* ---------- session setup ---------- */
function sessionSetupModalHtml() {
  const m = UI.modal; if (!m) return '';
  const t = taskById(m.taskId); if (!t) return emptyModalHtml('Task not found', 'This task is no longer here.');
  const strictOn = !!S.snap.data.settings.strictMode;
  const defaultMin = clampNum(Math.round(t.estimateMin || 25), 1, 180);
  const presets = Array.from(new Set([15, 25, 45, 60, defaultMin])).sort((a, b) => a - b);
  const nextStep = t.steps.find(x => !x.done);
  const stepOptions = t.steps.map(x => '<option value="' + attr(x.id) + '"' + (nextStep && x.id === nextStep.id ? ' selected' : '') + '>' + esc(x.title) + ' · ' + fmtMin(x.estimateMin) + (x.done ? ' · done' : '') + '</option>').join('');
  const mistakes = S.snap.derived.mistakes || [];
  const warmup = mistakes.length ? '<label class="check-row warmup-check"><input type="checkbox" name="warmup" checked><span><strong>Warm-up: fix ' + plural(mistakes.length, 'mistake') + ' first</strong><small>' + mistakes.slice(0, 3).map(c => esc(c.front)).join(' · ') + (mistakes.length > 3 ? ' · and ' + (mistakes.length - 3) + ' more' : '') + '. These come back sooner, so fixing them first makes the rest easier.</small></span></label>' : '';
  return '<div class="modal-backdrop" data-backdrop="1"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1"><header class="modal-head"><div><p class="eyebrow">Focus session</p><h2 id="modal-title" class="modal-title">' + esc(t.title) + '</h2><p class="modal-sub">' + esc(t.subject || (t.source === 'self' ? 'My task' : 'Classwork')) + ' · ' + fmtMin(t.estimateMin) + ' planned' + (t.focusMinutes > 0 ? ' · ' + fmtMin(t.focusMinutes) + ' focused so far' : '') + '</p></div><button type="button" class="icon-btn modal-close" data-action="closeModal" aria-label="Close">' + icon('x', 22) + '</button></header>' +
    '<form class="modal-form" data-form="sessionSetup" data-task-id="' + attr(t.id) + '" novalidate><div class="modal-body">' +
    '<div class="field"><span class="field-label" id="duration-label">How long?</span><div class="duration-grid" role="group" aria-labelledby="duration-label">' + presets.map(n => '<label class="duration-option"><input type="radio" name="durationPreset" value="' + n + '"' + (n === defaultMin ? ' checked' : '') + '><span><strong>' + n + '</strong> min</span></label>').join('') + '<label class="duration-option duration-custom"><input type="radio" name="durationPreset" value="custom"><span><input class="input" type="number" name="customMinutes" min="1" max="180" value="' + defaultMin + '" aria-label="Custom minutes" data-input="customMinutes"><small>min</small></span></label></div><p class="form-hint">Your estimate for this task is ' + fmtMin(t.estimateMin) + '. You can change it.</p></div>' +
    (t.stepsTotal ? '<div class="field"><label for="ss-step">What are you working on?</label><select class="select" id="ss-step" name="stepId"><option value="">Whole task</option>' + stepOptions + '</select>' + (nextStep ? '<p class="form-hint">Next unfinished step: ' + esc(nextStep.title) + '.</p>' : '') + '</div>' : '') +
    warmup +
    '<div class="notice"><strong>What happens when you start</strong><ul><li>OnTask covers the screen and shows this task and the time left.</li><li>Only OnTask and your study apps stay open. Other apps are closed.</li><li>Study web blocks every site on your block list. Other browsers are closed.</li><li>If you end early, you need the unlock code' + (strictOn ? ' and then wait ' + S.snap.data.settings.strictWaitSeconds + ' seconds.' : '.') + '</li></ul></div>' +
    '<label class="check-row"><input type="checkbox" name="strict"' + (strictOn ? ' checked disabled' : '') + '><span><strong>Strict wait</strong><small>' + (strictOn ? 'Strict mode is on in Settings. It stays on for this session.' : 'Add a ' + S.snap.data.settings.strictWaitSeconds + '-second wait after the correct code, before the session ends. You can turn this on here, but not off.') + '</small></span></label>' +
    '<p class="form-error" role="alert" hidden></p></div><div class="modal-foot"><button type="button" class="btn btn-ghost" data-action="closeModal">Not yet</button><button type="submit" class="btn btn-primary btn-lg">' + icon('play', 18) + 'Start focus</button></div></form></section></div>';
}

/* ---------- rules modal ---------- */
function rulesModalHtml() {
  const st = S.snap.data.settings;
  const allowed = new Set(st.allowedApps.map(a => a.bundleId));
  const blocked = new Set(st.blockedApps.map(a => a.bundleId));
  const cat = window.OnTaskCatalog || [];
  const studyIds = ['com.apple.calculator', 'com.apple.Dictionary', 'com.apple.Notes', 'com.apple.Preview', 'com.apple.TextEdit', 'com.apple.iWork.Pages', 'com.apple.iWork.Keynote', 'com.apple.iWork.Numbers', 'com.microsoft.Word', 'com.microsoft.Powerpoint', 'com.microsoft.Excel', 'com.apple.freeform', 'com.apple.iBooksX'];
  const blockIds = ['com.apple.Safari', 'com.google.Chrome', 'org.mozilla.firefox', 'com.microsoft.edgemac', 'com.brave.Browser', 'company.thebrowser.Browser', 'com.operasoftware.Opera', 'com.hnc.Discord', 'com.tinyspeck.slackmacgap', 'com.apple.MobileSMS', 'net.whatsapp.WhatsApp', 'ru.keepcoder.Telegram', 'org.whispersystems.signal-desktop', 'com.spotify.client', 'com.apple.Music', 'com.valvesoftware.steam', 'com.roblox.RobloxPlayer', 'com.mojang.minecraftlauncher', 'com.epicgames.EpicGamesLauncher', 'com.netflix.Netflix', 'com.amazon.primeservices', 'tv.twitch.desktop', 'com.chess.Desktop'];
  const studyApps = cat.filter(a => studyIds.includes(a.bundleId));
  const blockApps = cat.filter(a => blockIds.includes(a.bundleId));
  return '<div class="modal-backdrop" data-backdrop="1"><section class="modal modal-xl" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1"><header class="modal-head"><div><p class="eyebrow">Focus rules · code needed</p><h2 id="modal-title" class="modal-title">Choose what can stay open</h2><p class="modal-sub">These rules apply to every focus session. You can add blocks any time, but removing a block or changing these lists needs the unlock code.</p></div><button type="button" class="icon-btn modal-close" data-action="closeModal" aria-label="Close">' + icon('x', 22) + '</button></header>' +
    '<form class="modal-form" data-form="rules" novalidate><div class="modal-body">' +
    '<fieldset class="editor-section"><legend>Study apps that can stay open</legend><p class="form-hint">Keep this list short. OnTask and these apps count as on-task time. Every other app closes.</p><div class="app-check-grid">' + studyApps.map(a => '<label class="app-check"><input type="checkbox" name="allowedApp" value="' + attr(a.bundleId) + '"' + (allowed.has(a.bundleId) ? ' checked' : '') + '><span>' + esc(a.name) + '</span></label>').join('') + '</div></fieldset>' +
    '<fieldset class="editor-section"><legend>Always blocked apps</legend><p class="form-hint">These close as soon as they come to the front. Any app not on the study list closes too.</p><div class="app-check-grid">' + blockApps.map(a => '<label class="app-check"><input type="checkbox" name="blockedApp" value="' + attr(a.bundleId) + '"' + (blocked.has(a.bundleId) ? ' checked' : '') + '><span>' + esc(a.name) + '</span></label>').join('') + '</div></fieldset>' +
    '<fieldset class="editor-section"><legend>Blocked sites in Study web</legend><p class="form-hint">One site per line. Subdomains are blocked too. Study web is the only browser during focus.</p><div class="field"><label class="sr-only" for="rules-sites">Blocked sites</label><textarea class="textarea code-textarea" id="rules-sites" name="blockedSites" rows="5" spellcheck="false">' + esc(st.blockedSites.join('\n')) + '</textarea></div></fieldset>' +
    '<fieldset class="editor-section"><legend>Strict wait</legend><label class="check-row"><input type="checkbox" name="strictMode"' + (st.strictMode ? ' checked' : '') + '><span><strong>Add a wait after the correct code</strong><small>Useful when stopping quickly is the problem. It can add a little friction before an early end.</small></span></label><div class="field field-narrow"><label for="rules-wait">Wait length (seconds)</label><div class="input-suffix"><input class="input" id="rules-wait" name="strictWaitSeconds" type="number" min="15" max="300" step="15" value="' + st.strictWaitSeconds + '"><span>seconds</span></div></div></fieldset>' +
    '<div class="field"><label for="rules-code">Unlock code</label><input class="input code-input" id="rules-code" name="code" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="20 letters and numbers" required><p class="form-hint">Needed to save these focus rules. OnTask will check the code and save only if it is correct.</p></div>' +
    '<p class="form-error" role="alert" hidden></p></div><div class="modal-foot"><button type="button" class="btn btn-ghost" data-action="closeModal">Cancel</button><button type="submit" class="btn btn-primary">' + icon('lock', 17) + 'Save focus rules</button></div></form></section></div>';
}
function howCardsModalHtml() {
  return '<div class="modal-backdrop" data-backdrop="1"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1"><header class="modal-head"><div><p class="eyebrow">How cards work</p><h2 id="modal-title" class="modal-title">Short reviews that come back at the right time.</h2></div><button type="button" class="icon-btn modal-close" data-action="closeModal" aria-label="Close">' + icon('x', 22) + '</button></header><div class="modal-body"><div class="space-timeline">' + [['1', 'day'], ['3', 'days'], ['7', 'days'], ['16', 'days'], ['35', 'days'], ['60', 'days']].map(x => '<div class="space-step"><span class="space-dot"></span><strong>' + x[0] + '</strong><small>' + x[1] + '</small></div>').join('') + '</div><p class="section-copy">A flashcard asks one small question. Close the book, say the answer, then check. Rate how it felt. The next review is shown in plain words, like “next on Friday”.</p><ul class="method-list simple"><li><span>A</span><div><strong>Again</strong><p>The card comes back in 10 minutes today, drops a step and joins Mistakes to fix.</p></div></li><li><span>H</span><div><strong>Hard</strong><p>Stay at the same step, but come back sooner than a Good answer would.</p></div></li><li><span>G</span><div><strong>Good</strong><p>Move to the next step: 1, 3, 7, 16, 35 or 60 days.</p></div></li><li><span>E</span><div><strong>Easy</strong><p>Skip one step. It moves further out.</p></div></li></ul><p class="form-hint">Open any task and use the Recall tab to add a card. The Today plan shows reviews when they are due.</p></div><div class="modal-foot"><button type="button" class="btn btn-primary" data-action="closeModal" data-autofocus>Got it</button></div></section></div>';
}

/* ---------- review flashcards ---------- */
function startReview(opts) {
  const o = opts || {};
  const d = S.snap.derived;
  let ids = [];
  if (o.mode === 'card') ids = [o.cardId];
  else if (o.mode === 'warmup') ids = (o.ids || []).slice();
  else if (o.mode === 'mistakes') ids = d.mistakes.map(c => c.id);
  else if (o.mode === 'confusing') ids = d.confusingCards.map(c => c.id);
  else if (o.mode === 'reteach') ids = d.reteachCards.map(c => c.id);
  else if (o.mode === 'assignmentDue') ids = d.cards.filter(c => c.assignmentId === o.assignmentId && !c.progress.dueAt || c.assignmentId === o.assignmentId && c.progress.dueAt <= d.now).map(c => c.id);
  else if (o.mode === 'assignmentAll') ids = d.cards.filter(c => c.assignmentId === o.assignmentId).map(c => c.id);
  else if (o.mode === 'all') ids = d.cards.slice().sort((a, b) => (a.progress.dueAt || 0) - (b.progress.dueAt || 0)).map(c => c.id);
  else if (o.mode === 'evening' || o.mode === 'due') ids = d.dueCards.map(c => c.id);
  if ((o.mode === 'evening') && !ids.length) ids = d.cards.slice().sort((a, b) => (a.progress.dueAt || 0) - (b.progress.dueAt || 0)).map(c => c.id);
  ids = ids.filter(id => !!cardById(id));
  if (o.mode === 'assignmentDue') { ids = d.cards.filter(c => c.assignmentId === o.assignmentId && (!c.progress.dueAt || c.progress.dueAt <= d.now)).map(c => c.id); }
  if (!ids.length) { toast(o.mode === 'mistakes' || o.mode === 'warmup' ? 'No mistakes to fix right now.' : o.mode === 'confusing' ? 'No cards are marked as still confusing.' : o.mode === 'reteach' ? 'No cards need re-teaching right now.' : 'No cards are due right now.'); return; }
  const first = cardById(ids[0]);
  UI.reviewOpener = document.activeElement;
  UI.review = { ids: ids, idx: 0, shown: false, results: { again: 0, hard: 0, good: 0, easy: 0 }, answered: 0, requeued: {}, done: false, title: first ? first.assignmentTitle : 'Review', mode: o.mode || 'due', busy: false };
  document.body.classList.add('modal-open');
  renderOverlay(true);
}
function reviewModalHtml() {
  const r = UI.review; if (!r) return '';
  if (r.done) {
    const total = r.answered;
    const again = r.results.again;
    return '<div class="modal-backdrop"><section class="modal review-modal" role="dialog" aria-modal="true" aria-labelledby="review-title" tabindex="-1"><header class="review-head"><div><p class="eyebrow">Review complete</p><p class="review-count">' + total + (total === 1 ? ' answer' : ' answers') + '</p></div><button type="button" class="icon-btn review-close" data-action="closeReview" aria-label="Close review" data-autofocus>' + icon('x', 22) + '</button></header>' +
      '<div class="review-body review-done"><div class="review-done-mark">' + icon('check', 28) + '</div><h2 id="review-title" class="review-done-title">' + (r.mode === 'warmup' ? 'Warm-up done. Those mistakes are back in your memory.' : 'Review done. That is how memory grows.') + '</h2><p class="review-done-copy">' + (again ? again + (again === 1 ? ' card was' : ' cards were') + ' marked Again during this review.' : 'No cards needed an early return this time.') + ' The next reviews are set.</p>' +
      '<div class="review-result-grid"><div><strong>' + r.results.good + '</strong><span>Good</span></div><div><strong>' + r.results.easy + '</strong><span>Easy</span></div><div><strong>' + r.results.hard + '</strong><span>Hard</span></div><div><strong>' + r.results.again + '</strong><span>Again</span></div></div>' +
      '<div class="review-done-actions"><button type="button" class="btn btn-primary btn-lg" data-action="closeReview">' + (S.snap.flags.phase === 'locked' ? 'Back to focus' : 'Back to my day') + '</button>' + (S.snap.derived.mistakes.length ? '<button type="button" class="btn btn-secondary" data-action="reviewAgainMistakes">Practice remaining mistakes · ' + S.snap.derived.mistakes.length + '</button>' : '') + '</div></div></section></div>';
  }
  const c = cardById(r.ids[r.idx]);
  if (!c) { return '<div class="modal-backdrop"><section class="modal review-modal" role="dialog" aria-modal="true" aria-labelledby="review-title" tabindex="-1"><header class="review-head"><div><p class="eyebrow">Review</p><p class="review-count">Card ' + (r.idx + 1) + ' of ' + r.ids.length + '</p></div><button type="button" class="icon-btn review-close" data-action="closeReview" aria-label="Close review">' + icon('x', 22) + '</button></header><div class="review-body review-done"><h2 id="review-title" class="review-done-title">Review done.</h2><div class="review-done-actions"><button type="button" class="btn btn-primary" data-action="closeReview">Close</button></div></div></section></div>'; }
  const pct = Math.round((r.idx / r.ids.length) * 100);
  const total = r.ids.length;
  let body = '';
  if (!r.shown) {
    body = '<div class="review-body"><p class="review-label">' + esc(c.assignmentSubject || 'Question') + '</p><h2 id="review-title" class="review-front">' + esc(c.front) + '</h2><p class="review-hint">Say the answer in your head first. Then check.</p><button type="button" class="btn btn-primary btn-lg review-show" data-action="reviewShowAnswer" data-autofocus>Show answer</button><p class="review-key-hint">Press Space to show the answer. Press Esc to stop for now.</p></div>';
  } else {
    const ratings = [['again', 'Again', '1'], ['hard', 'Hard', '2'], ['good', 'Good', '3'], ['easy', 'Easy', '4']];
    body = '<div class="review-body"><p class="review-label">' + esc(c.assignmentSubject || 'Question') + '</p><p class="review-front-small">' + esc(c.front) + '</p><div class="review-answer" role="region" aria-label="Answer"><p class="review-label">Answer</p><p class="review-back">' + esc(c.back) + '</p></div><div class="review-reason"><p class="review-label">Why this is right</p><p>' + esc(c.reason || 'This answer matches the key idea on the card. Add a reason when you edit the card to make it clearer next time.') + '</p></div>' +
      ((c.progress.confusing || c.progress.reteach) && (c.assignmentWorkedExample || c.assignmentExplanation) ? '<details class="review-worked"' + (c.progress.reteach ? ' open' : '') + '><summary>Worked example for this idea</summary><p>' + esc(c.assignmentWorkedExample || c.assignmentExplanation) + '</p></details>' : '') +
      '<div class="review-flag-row"><button type="button" class="btn btn-ghost btn-sm review-confusing-toggle" data-action="toggleConfusing" data-card-id="' + attr(c.id) + '" data-confusing="' + (c.progress.confusing ? '1' : '0') + '" aria-pressed="' + (c.progress.confusing ? 'true' : 'false') + '">' + (c.progress.confusing ? 'Not confusing now' : 'Still confusing') + '</button>' + (c.progress.reteach ? '<span class="review-reteach-note">' + icon('rotate', 14) + 'Flagged for re-teaching</span>' : '') + '</div>' +
      '<p class="review-rating-q">How well did you remember?</p><div class="rating-grid">' + ratings.map(x => '<button type="button" class="rating-btn is-' + x[0] + '" data-action="rateCard" data-rating="' + x[0] + '"' + (x[0] === 'again' ? ' data-autofocus' : '') + ' aria-label="' + x[1] + ', next review: ' + attr(intervalText(c, x[0])) + '"><span class="rating-key">' + x[2] + '</span><span class="rating-name">' + x[1] + '</span><small>' + esc(intervalText(c, x[0])) + '</small></button>').join('') + '</div><p class="review-key-hint">Use keys 1–4 to rate. Be honest. A hard card is useful information.</p></div>';
  }
  return '<div class="modal-backdrop"><section class="modal review-modal" role="dialog" aria-modal="true" aria-labelledby="review-title" tabindex="-1"><header class="review-head"><div><p class="eyebrow">' + (r.mode === 'mistakes' ? 'Fixing mistakes' : r.mode === 'warmup' ? 'Warm-up · mistakes to fix' : r.mode === 'all' || r.mode === 'evening' ? 'Review' : 'Active recall') + ' · ' + esc(c.assignmentTitle || r.title || 'Review') + '</p><p class="review-count">Card ' + (r.idx + 1) + ' of ' + total + (S.snap.flags.phase === 'locked' ? ' · your focus timer is running' : '') + '</p></div><button type="button" class="icon-btn review-close" data-action="closeReview" aria-label="Close review">' + icon('x', 22) + '</button></header><div class="review-progress" aria-hidden="true"><span style="width:' + pct + '%"></span></div>' + body + '</section></div>';
}
function focusReviewTarget() {
  requestAnimationFrame(() => {
    const root = overlayRoot.querySelector('.modal'); if (!root) return;
    let el = root.querySelector('[data-autofocus]') || root;
    if (UI.review && !UI.review.done) el = UI.review.shown ? (root.querySelector('.rating-btn.is-again') || root) : (root.querySelector('[data-action="reviewShowAnswer"]') || root);
    try { el.focus({ preventScroll: false }); } catch (e) {}
  });
}

/* ---------- focus lock ---------- */
function warningHtml(w) {
  if (!w) return '';
  return '<div class="session-warning" role="alert">' + icon(w.kind === 'site' ? 'lock' : 'target', 18) + '<span>' + esc(w.message) + '</span></div>';
}
function lockSlotHtml() { return '<div id="session-warning" class="session-warning-slot" aria-live="assertive">' + warningHtml(S.snap.flags.warning) + '</div>'; }
function activeTask() { const a = S.snap.data.activeSession; return a ? taskById(a.assignmentId) : null; }
function lockTimer(active, now, requiresCode) {
  const remaining = (requiresCode || active.authorizedForRecall) ? 0 : Math.max(0, (active.plannedEndsAt - now) / 1000);
  const frac = active.plannedSeconds ? clampNum(1 - remaining / active.plannedSeconds, 0, 1) : 0;
  return { remaining, frac };
}
function lockEncouragement(frac) { if (frac < 0.12) return 'Settle in. One line at a time.'; if (frac < 0.72) return 'You are in the middle of it. Keep going.'; return 'Last few minutes. Stay with the task.'; }
function lockTopHtml(tag) {
  return '<header class="lock-top"><div class="lock-brand">' + logoMark(30) + '<span class="lock-brand-name">OnTask</span><span class="lock-tag">' + esc(tag) + '</span></div><div class="lock-status">' + icon('lock', 15) + '<span>Locked in</span></div></header>';
}
function focusLockHtml() {
  const f = S.snap.flags, a = S.snap.data.activeSession, t = activeTask(), now = f.serverNow;
  const requiresCode = !!f.requiresCode;
  const { remaining, frac } = lockTimer(a, now, requiresCode);
  const C = 2 * Math.PI * 140;
  const step = a.stepId && t ? t.steps.find(s => s.id === a.stepId) : null;
  const title = t ? t.title : 'Focus session';
  const subject = t ? (t.subject || (t.source === 'self' ? 'My task' : 'Classwork')) : 'Focus';
  const apps = S.snap.data.settings.allowedApps || [];
  const tools = apps.map(app => '<button type="button" class="lock-tool" data-action="openAllowedApp" data-bundle-id="' + attr(app.bundleId) + '" title="Open ' + attr(app.name) + '">' + icon('book', 15) + '<span>' + esc(app.name) + '</span></button>').join('');
  const warning = lockSlotHtml();
  const callout = requiresCode ? '<div class="lock-code-callout"><div>' + icon('clock', 20) + '<div><strong>The timer ended while OnTask was closed.</strong><p>Enter your unlock code to close this session. Time away was counted as off task.</p></div></div><button type="button" class="btn btn-lock-primary" data-action="lockOpenHelp">Enter unlock code</button></div>' : '';
  return '<div class="lock-screen"><div class="lock-glow" aria-hidden="true"></div>' + lockTopHtml('Focus session') + warning +
    '<main class="lock-main"><div class="lock-task-block"><p class="lock-subject">' + esc(subject) + '</p><h1 class="lock-title">' + esc(title) + '</h1>' + (step ? '<p class="lock-step">' + icon('target', 15) + 'Step: ' + esc(step.title) + '</p>' : '') + '</div>' +
    '<div class="lock-ring-wrap"><svg class="lock-ring" viewBox="0 0 320 320" aria-hidden="true"><circle class="ring-track" cx="160" cy="160" r="140"/><circle class="ring-fill" data-ring-progress cx="160" cy="160" r="140" stroke-dasharray="' + C.toFixed(2) + '" stroke-dashoffset="' + (C * (1 - frac)).toFixed(2) + '" data-circ="' + C.toFixed(2) + '"/><circle class="ring-tick" cx="160" cy="10" r="3"/><circle class="ring-tick" cx="310" cy="160" r="3"/><circle class="ring-tick" cx="160" cy="310" r="3"/><circle class="ring-tick" cx="10" cy="160" r="3"/></svg>' +
      '<div class="lock-time"><span class="lock-time-value" data-timer aria-label="Time left">' + minutesToClock(remaining) + '</span><small>' + (requiresCode ? 'Time is up' : remaining > 0 ? 'left in this sitting' : 'Time is up') + '</small></div></div>' +
    (requiresCode ? '' : '<p class="lock-encourage">' + esc(lockEncouragement(frac)) + '</p>') + callout +
    '<div class="lock-actions"><button type="button" class="btn btn-lock-primary btn-lg" data-action="lockOpenWeb"' + (requiresCode ? ' disabled' : '') + '>' + icon('book', 19) + 'Study web</button><button type="button" class="btn btn-lock-ghost btn-lg" data-action="lockOpenHelp">' + icon('target', 18) + (requiresCode ? 'Enter unlock code' : 'Need help / end early') + '</button></div>' +
    (requiresCode ? '' : '<div class="lock-tools-wrap"><p class="lock-tools-label">Study apps that can stay open</p><div class="lock-tools">' + tools + '</div></div>') +
    '</main><footer class="lock-foot"><span>' + icon('lock', 14) + 'Other apps close. Listed sites stay blocked in Study web.</span><span>Study apps open in front. The menu-bar timer keeps the time.</span></footer></div>';
}
/* ---------- Round 19 maths answer box (LaTeX input + live preview) ---------- */
function mathToolbarHtml() {
  const keys = [
    ['\\frac{}{}', 'a/b', 'Fraction'],
    ['\\sqrt{}', '√', 'Square root'],
    ['^{}', 'x²', 'Power'],
    ['\\pi', 'π', 'Pi'],
    ['\\theta', 'θ', 'Theta'],
    ['\\times', '×', 'Times'],
    ['\\div', '÷', 'Divide'],
    ['\\le', '≤', 'Less than or equal'],
    ['\\ge', '≥', 'Greater than or equal'],
    ['\\ne', '≠', 'Not equal'],
    ['\\pm', '±', 'Plus or minus'],
    ['^{\\circ}', '°', 'Degrees'],
    ['(', '(', 'Open bracket'],
    [')', ')', 'Close bracket']
  ];
  return '<div class="math-toolbar" role="toolbar" aria-label="Maths symbol palette">' +
    keys.map(k => '<button type="button" class="btn btn-quiet btn-sm math-key" data-action="mathInsert" data-insert="' + attr(k[0]) + '" title="' + attr(k[2]) + '" aria-label="' + attr(k[2]) + '">' + esc(k[1]) + '</button>').join('') +
    '</div>';
}
function updateMathPreview(el) {
  if (!el) return;
  const box = el.closest ? el.closest('[data-math-answer]') : null;
  if (!box) return;
  const pv = box.querySelector('[data-math-preview]');
  if (!pv) return;
  const raw = String(el.value == null ? '' : el.value);
  pv.innerHTML = raw.trim() ? mathHtml(raw) : '<span class="math-preview-empty">Rendered maths appears here as you type.</span>';
}
function lessonIsMaths(lesson) {
  if (!lesson) return false;
  if (window.OnTaskLesson && typeof window.OnTaskLesson.isMathsLesson === 'function') return !!window.OnTaskLesson.isMathsLesson(lesson);
  return !!(lesson.mathsCourse || lesson.category === 'maths' || lesson.category === 'fsmq' || /mathematics|fsmq/i.test(lesson.subject || ''));
}
function mathAnswerBoxHtml(q, isMaths) {
  const written = q.type === 'written';
  const id = 'lesson-answer';
  const label = 'Your maths answer';
  const placeholder = written ? 'Show your steps and answer, e.g. 3(2 - \\sqrt{3}) = 6 - 3\\sqrt{3}' : (q.type === 'numeric' ? 'Type a number or maths, e.g. 7.5, 3/4, 3\\sqrt{2}' : 'Type or build your answer, e.g. 3\\sqrt{2} or \\frac{5}{6}');
  const control = written
    ? '<textarea class="textarea ll-answer-area math-input" id="' + id + '" name="answer" rows="4" maxlength="3000" placeholder="' + attr(placeholder) + '" data-input="mathAnswer" data-math-input data-autofocus required></textarea>'
    : '<input class="input ll-answer-input math-input" id="' + id + '" name="answer" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="' + attr(placeholder) + '" data-input="mathAnswer" data-math-input data-autofocus required>';
  const unit = (!written && q.unit) ? '<span class="ll-unit">' + esc(q.unit) + '</span>' : '';
  const hint = written
    ? 'Type steps and words, or use the buttons for symbols. LaTeX like \\frac{a}{b}, \\sqrt{x} and x^2 is rendered below. Equivalent forms count.'
    : 'Type LaTeX or use the buttons. Fractions, roots, powers, pi and inequalities render below. Equivalent forms count (for example 3\\sqrt{2} and \\sqrt{18}).';
  return '<div class="field math-answer-box" data-math-answer>' +
    '<label for="' + id + '">' + label + '</label>' +
    mathToolbarHtml() +
    '<div class="ll-answer-row">' + control + unit + '</div>' +
    '<div class="math-preview" data-math-preview aria-live="polite"><span class="math-preview-empty">Rendered maths appears here as you type.</span></div>' +
    '<p class="form-hint">' + esc(hint) + '</p>' +
    '<p class="form-hint">Tip: on the Surface pen, write the answer on the whiteboard and press Done. Whiteboard ink and typed answers use the same mark scheme.</p>' +
    '</div>';
}
/* ---------- lesson lock ---------- */
function lessonQuestionHtml(q, isFinal, tries, isMaths, isCs) {
  const autofocus = ' data-autofocus';
  if (isMaths && q.type !== 'choice') return mathAnswerBoxHtml(q, isMaths);
  const me = v => isCs ? csHtml(v) : (isMaths ? mathHtml(v) : esc(v));
  if (q.type === 'choice') {
    return '<fieldset class="ll-choice-field"><legend class="sr-only">Choose one answer</legend><div class="ll-choices">' + (q.options || []).map((o, i) => '<label class="ll-choice"><input type="radio" name="answer" value="#' + i + '"' + (i === 0 ? autofocus : '') + ' required><span class="ll-choice-key" aria-hidden="true">' + String.fromCharCode(65 + i) + '</span><span class="ll-choice-text">' + me(o) + '</span></label>').join('') + '</div></fieldset>';
  }
  if (q.type === 'numeric') {
    return '<div class="field"><label for="lesson-answer">Your answer</label><div class="ll-answer-row"><input class="input ll-answer-input" id="lesson-answer" name="answer" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" placeholder="Type a number"' + autofocus + ' required>' + (q.unit ? '<span class="ll-unit">' + esc(q.unit) + '</span>' : '') + '</div><p class="form-hint">Type the number. Fractions like 3/4 and decimals both work. Do not add extra words.</p></div>';
  }
  if (q.type === 'written') {
    const need = q.minPoints || 1;
    return '<div class="field"><label for="lesson-answer">Your answer</label><textarea class="textarea ll-answer-area" id="lesson-answer" name="answer" rows="4" maxlength="3000" placeholder="Write a full sentence or two in your own words."' + autofocus + ' required></textarea><p class="form-hint">Marked against a mark scheme. Include at least ' + need + ' key point' + (need === 1 ? '' : 's') + ' and write at least 3 words.</p></div>';
  }
  return '<div class="field"><label for="lesson-answer">Your answer</label><input class="input ll-answer-input" id="lesson-answer" name="answer" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Type your answer"' + autofocus + ' required><p class="form-hint">Spelling matters for key words. Check the worked example if you are unsure.</p></div>';
}
function plainSourceHtml(v) {
  const L = window.OnTaskLesson;
  return (L && typeof L.sourceTextHtml === 'function') ? L.sourceTextHtml(v) : nl2br(v);
}
function aiMarkerStatus() { return (typeof S !== 'undefined' && S.snap && S.snap.aiStatus) ? S.snap.aiStatus : null; }
function localReaderStatus() { const st = aiMarkerStatus(); return st && st.localReader ? st.localReader : null; }
function markerNoteHtml(marker, extraClass) {
  const m = marker || null;
  if (m && (m.mode === 'ai' || m.mode === 'local-ai')) {
    const isLocal = m.mode === 'local-ai';
    const isGroq = !isLocal && (m.provider === 'groq' || !!m.groq);
    const label = isGroq ? 'Marked by Groq AI' : (isLocal ? tOr('marker.markedByLocalAI', 'Marked by local AI') : tOr('marker.markedByAI', 'Marked by AI'));
    const provider = !isLocal && !isGroq && m.provider ? ' · ' + esc(m.provider) : (isLocal ? ' · on this Mac' : '');
    const model = m.model ? ' · ' + esc(m.model) : '';
    const fallbackNote = m.fallbackNote ? ' ' + esc(m.fallbackNote) : '';
    const tail = isLocal ? '. The app calculated the score from the mark-scheme points; check each point and reason.' : (isGroq ? '. Groq cloud marking can still make mistakes; check each point.' : '. AI marking can still make mistakes; check each point.');
    return '<p class="ll-marker ' + (isLocal ? 'is-local-ai' : 'is-ai') + (extraClass ? ' ' + extraClass : '') + '" data-marker="' + (isLocal ? 'local-ai' : (isGroq ? 'groq' : 'ai')) + '" role="note">' + icon('spark', 14) + ' ' + label + provider + model + fallbackNote + tail + '</p>';
  }
  const st = aiMarkerStatus();
  const groqFallback = !!(m && (m.provider === 'groq' || /groq/i.test(String(m.reason || ''))));
  if (groqFallback) {
    const why = (m && m.reason) ? ' (' + esc(m.reason) + ')' : '';
    return '<p class="ll-marker is-fallback' + (extraClass ? ' ' + extraClass : '') + '" data-marker="fallback" role="note">' + icon('book', 14) + ' Groq did not answer, marked by the built-in rules' + why + '.</p>';
  }
  const localFallback = !!(m && (m.provider === 'local' || /local AI/i.test(String(m.reason || ''))));
  if (localFallback) {
    const localRuleLabel = currentLanguage() !== 'en' ? tOr('marker.markedByRules', '') : '';
    const localFallbackText = currentLanguage() !== 'en'
      ? localRuleLabel + ' (' + esc((m && m.reason) || 'not available') + ').'
      : 'Offline fallback used: the local AI could not mark this answer (' + esc((m && m.reason) || 'not available') + '). Marked by the built-in rules instead.';
    return '<p class="ll-marker is-fallback' + (extraClass ? ' ' + extraClass : '') + '" data-marker="fallback" role="note">' + icon('book', 14) + ' ' + localFallbackText + '</p>';
  }
  const reason = m && m.reason ? ' (' + esc(m.reason) + ')' : (st && !st.configured && st.reason ? ' (' + esc(st.reason) + ')' : '');
  const setup = st && st.configured ? '' : ' Set up AI marking in Settings.';
  return '<p class="ll-marker is-fallback' + (extraClass ? ' ' + extraClass : '') + '" data-marker="fallback" role="note">' + icon('book', 14) + ' Offline fallback used: no AI model marked this answer' + reason + '.' + setup + '</p>';
}
function lessonPointsHtml(fb, isMaths, isCs) {
  const hit = fb.pointsHit || [];
  const missed = fb.pointsMissed || [];
  const hasPts = Array.isArray(fb.points) && fb.points.length > 0;
  if (!hasPts && !hit.length && !missed.length) return '';
  const me = v => isCs ? csHtml(v) : (isMaths ? mathHtml(v) : esc(v));
  const pm = fb.pointMarks || {};
  const hasScore = fb.awardedMarks != null && fb.totalMarks != null;
  const row = function (label, earned, marks, reason) {
    const n = marks != null ? Number(marks) : Number(pm[label]);
    return '<li class="' + (earned ? 'is-hit' : 'is-miss') + '">' + (earned ? icon('check', 14) : '<span class="ll-point-dot" aria-hidden="true"></span>') +
      '<span class="ll-point-body"><span class="ll-point-label">' + me(label) + (n > 0 ? ' <span class="ll-point-ms">(' + n + ' mark' + (n === 1 ? '' : 's') + ')</span>' : '') + '</span>' +
      (reason ? '<span class="ll-point-reason">' + (currentLanguage() !== 'en' ? esc(tOr('marker.reason', 'Reason:')) + ' ' : '') + esc(reason) + '</span>' : '') + '</span></li>';
  };
  const rows = hasPts
    ? fb.points.map(function (p) { return row(p.label, !!p.earned, p.marks, p.reason || ''); }).join('')
    : hit.map(x => row(x, true, null, '')).join('') + missed.map(x => row(x, false, null, '')).join('');
  return '<div class="ll-points"><p class="eyebrow">Mark scheme' + (hasScore ? ' — ' + Number(fb.awardedMarks) + ' / ' + Number(fb.totalMarks) + ' marks' : '') + '</p><ul>' + rows + '</ul></div>';
}
function lessonFeedbackHtml(lesson, view, session, isFinal) {
  const fb = view.lastFeedback || {};
  const retryQ = session && session.retry && session.retry.question ? session.retry.question : null;
  const q = retryQ || (isFinal ? lesson.finalCheck : ((lesson.steps || [])[session.stepIndex] || {}).question) || {};
  const isMaths = lessonIsMaths(lesson);
  const isCs = !!(lesson && (lesson.csCourse || lesson.dtCourse));
  const me = v => isCs ? csHtml(v) : (isMaths ? mathHtml(v) : esc(v));
  const mh = v => isCs ? csNl2br(v) : (isMaths ? mathNl2br(v) : nl2br(v));
  const nextLabel = (fb.correct || fb.revealed) ? (isFinal ? 'See my summary' : 'Next step') : 'Re-teach this step and try a fresh question';
  const isChoiceQ = q && q.type === 'choice';
  const markerHtml = isChoiceQ ? '<p class="ll-marker is-rules" data-marker="exact">' + icon('check', 14) + ' Multiple-choice answers are checked exactly against the correct option.</p>' : markerNoteHtml(fb.marker);
  const matchNote = q && q.type === 'written' && (q.keyPoints || []).length && !(fb.marker && (fb.marker.mode === 'ai' || fb.marker.mode === 'local-ai')) ? '<p class="ll-mark-note" data-mark-note>Marking is key-point matching. It can miss nuance; it is not examiner-level marking.</p>' : '';
  const diagObj = fb.diagnosis || null;
  const diagText = diagObj ? (typeof diagObj === 'string' ? diagObj : String(diagObj.diagnosis || diagObj.label || '')) : '';
  const diagLabel = diagObj && typeof diagObj === 'object' && diagObj.label ? String(diagObj.label) : 'What went wrong';
  const diagHtml = diagText ? '<div class="ll-diagnosis" data-wrong-diagnosis data-misconception="' + attr((diagObj && diagObj.id) || fb.misconceptionId || '') + '"><p class="eyebrow">' + icon('target', 14) + ' ' + esc(diagLabel) + '</p><p>' + mh(diagText) + '</p></div>' : '';
  const whyText = String(fb.why || '').trim();
  const wrongReasonText = (fb.wrongReason && String(fb.wrongReason).trim() !== whyText) ? fb.wrongReason : '';
  const whyWrongHtml = (!fb.correct && !fb.revealed && fb.why) ? '<div class="ll-why ll-why-wrong" data-why-wrong><p class="eyebrow">Why this is not right yet</p>' + (wrongReasonText ? '<p class="ll-wrong-reason" data-wrong-reason>' + mh(wrongReasonText) + '</p>' : '') + (whyText ? '<p data-rule-why>' + mh(whyText) + '</p>' : '') + '</div>' : '';
  const teachPointsHtml = (fb.teachPoints && fb.teachPoints.length) ? '<div class="ll-teach-points" data-teach-points><p class="eyebrow">' + icon('book', 14) + ' Targeted re-teach</p><ul>' + fb.teachPoints.map(t => '<li><strong>' + me(t.label) + '</strong><span>' + me(t.tip || '') + '</span></li>').join('') + '</ul></div>' : '';
  const markingUnsureHtml = fb.markingNote ? '<p class="ll-mark-unsure" data-mark-unsure role="note">' + esc(fb.markingNote) + '</p>' : '';
  const aiFeedbackLabel = fb.marker ? (fb.marker.mode === 'local-ai' ? (currentLanguage() !== 'en' ? tOr('marker.nextStep', 'Next step:') : 'Next step:') : tOr('marker.aiFeedback', 'AI feedback:')) : '';
  const aiFeedbackHtml = (fb.marker && (fb.marker.mode === 'ai' || fb.marker.mode === 'local-ai') && fb.feedback) ? '<p class="ll-ai-feedback" data-ai-feedback><strong>' + aiFeedbackLabel + '</strong> ' + esc(fb.feedback) + '</p>' : '';
  if (fb.correct) {
    return '<section class="ll-card ll-feedback is-correct" aria-labelledby="ll-feedback-title"><div class="ll-feedback-mark">' + icon('check', 30) + '</div><p class="eyebrow">' + (isFinal ? 'Final check' : 'Marked') + ' · correct</p><h1 class="ll-heading" id="ll-feedback-title">' + (fb.firstTry ? 'Right first time.' : 'That is it.') + '</h1>' +
      (fb.summary && fb.summary !== 'Correct.' ? '<p class="ll-feedback-sum">' + esc(fb.summary) + '</p>' : '') + aiFeedbackHtml +
      (fb.skippedAhead ? '<p class="ll-adaptive-note" role="note">' + icon('spark', 14) + ' You got this right first try, so OnTask skips ahead to the next question.</p>' : '') +
      '<div class="ll-why"><p class="eyebrow">Why this is right</p><p>' + mh(fb.why || '') + '</p></div>' + lessonPointsHtml(fb, isMaths, isCs) + markerHtml + matchNote +
      '<div class="ll-actions"><button type="button" class="btn btn-primary btn-lg" data-action="lessonAdvance" data-autofocus>' + esc(nextLabel) + ' ' + icon('arrowRight', 18) + '</button></div></section>';
  }
  if (fb.revealed) {
    return '<section class="ll-card ll-feedback is-reveal" aria-labelledby="ll-feedback-title"><div class="ll-feedback-mark">' + icon('book', 28) + '</div><p class="eyebrow">' + (isFinal ? 'Final check' : 'Marked') + ' · answer shown</p><h1 class="ll-heading" id="ll-feedback-title">Here is the answer and why it works.</h1>' +
      (diagHtml) +
      '<div class="ll-answer-box"><p class="eyebrow">Answer</p><p class="ll-answer-value">' + mh(fb.expected || '') + '</p></div>' +
      '<div class="ll-why"><p class="eyebrow">Why</p><p>' + mh(fb.why || '') + '</p></div>' + lessonPointsHtml(fb, isMaths, isCs) + markerHtml + aiFeedbackHtml + markingUnsureHtml + matchNote + teachPointsHtml +
      '<div class="ll-reteach"><p class="eyebrow">Remember this</p><p>' + mh(fb.reteach || q.reteach || '') + '</p></div>' +
      '<div class="ll-actions"><button type="button" class="btn btn-primary btn-lg" data-action="lessonAdvance" data-autofocus>' + esc(nextLabel) + ' ' + icon('arrowRight', 18) + '</button></div></section>';
  }
  return '<section class="ll-card ll-feedback is-wrong" aria-labelledby="ll-feedback-title"><div class="ll-feedback-mark">' + icon('rotate', 28) + '</div><p class="eyebrow">' + (isFinal ? 'Final check' : 'Marked') + ' · not quite</p><h1 class="ll-heading" id="ll-feedback-title">Not quite yet. Let us look at it another way.</h1>' +
    (fb.summary && !/^not quite(?: yet)?\.?$/i.test(String(fb.summary).trim()) ? '<p class="ll-feedback-sum">' + esc(fb.summary) + (fb.nearMiss ? ' You are very close — check the spelling.' : '') + '</p>' : (fb.nearMiss ? '<p class="ll-feedback-sum">You are very close — check the spelling.</p>' : '')) + aiFeedbackHtml + diagHtml + whyWrongHtml +
    (fb.pointsHit || fb.pointsMissed ? lessonPointsHtml(fb, isMaths, isCs) : '') + markerHtml + markingUnsureHtml + teachPointsHtml +
    '<div class="ll-reteach"><p class="eyebrow">Re-teach this exact step</p><p>' + mh(fb.reteach || q.reteach || '') + '</p></div>' + matchNote +
    '<p class="form-hint">' + (fb.goBackToTeach ? 'OnTask goes back to this exact step, then gives you a fresh question on the same skill.' : fb.retryNext ? 'OnTask will give you a fresh question on the same skill.' : 'You have another try. The answer is not shown yet. Use the re-teach above.') + '</p>' +
    '<div class="ll-actions"><button type="button" class="btn btn-primary btn-lg" data-action="lessonAdvance" data-autofocus>' + me(nextLabel) + ' ' + icon('rotate', 18) + '</button></div></section>';
}
function lessonAskKey(payload) {
  if (!payload || !payload.view) return '';
  const v = payload.view, s = payload.session || {};
  return [s.id || v.sessionId || '', v.stage || '', s.stepIndex == null ? '' : s.stepIndex].join('|');
}
function lessonAskResultHtml(r) {
  if (!r) return '';
  const cls = r.ok ? (r.kind === 'hint' ? 'is-hint' : 'is-answer') : 'is-unsupported';
  const sourceLabel = r.source === 'glossary' ? 'From this lesson’s glossary' : r.source === 'knowledge-base' ? 'From OnTask’s built-in knowledge base' : r.source === 'lesson' ? (r.kind === 'hint' ? 'Hint from this lesson' : 'From this lesson') : 'Offline tutor';
  let html = '<div class="ll-ask-card ' + cls + '" data-ask-kind="' + attr(r.kind || '') + '"><p class="ll-ask-source">' + esc(sourceLabel) + '</p><h3 class="ll-ask-title">' + esc(r.title || '') + '</h3><p class="ll-ask-answer">' + nl2br(r.answer || '') + '</p>';
  if (r.example) html += '<div class="ll-ask-example"><p class="eyebrow">' + icon('spark', 14) + ' Worked example' + (r.stepTitle ? ' · ' + esc(r.stepTitle) : '') + '</p><p>' + nl2br(r.example) + '</p></div>';
  if (r.suggestions && r.suggestions.length) {
    html += '<div class="ll-ask-suggestions">' + r.suggestions.map(s => s.type === 'freebuff'
      ? '<button type="button" class="btn btn-secondary btn-sm ll-ask-suggestion" data-action="askFreebuff" data-bundle-id="com.freebuff.app">' + icon('spark', 14) + esc(s.label || 'Ask Freebuff') + '</button>'
      : '<button type="button" class="btn btn-quiet btn-sm ll-ask-suggestion" data-action="askReadStep" data-step-index="' + attr(s.stepIndex) + '">' + esc(s.label || 'Re-read the step') + '</button>').join('') + '</div>';
  }
  return html + '</div>';
}
function lessonAskHtml(payload) {
  const key = lessonAskKey(payload);
  const current = UI.lessonAsk && UI.lessonAsk.key === key ? UI.lessonAsk : null;
  const draft = current ? current.query : (UI.lessonAskDraft || '');
  return '<section class="ll-ask" aria-labelledby="ll-ask-title">' +
    '<div class="ll-ask-head"><p class="eyebrow" id="ll-ask-title">' + icon('spark', 14) + ' Ask about this lesson</p><p class="ll-ask-hint">Offline tutor: searches this lesson and OnTask’s knowledge base. It explains the step and gives hints, not marked answers.</p></div>' +
    '<form class="ll-ask-form" data-form="lessonAsk" novalidate><label class="sr-only" for="lesson-ask">Ask a question about this lesson</label><input class="input ll-ask-input" id="lesson-ask" name="query" type="text" maxlength="300" autocomplete="off" placeholder="What does ... mean? Why ...? Give me a hint" value="' + attr(draft) + '" data-input="lessonAskDraft"><button type="submit" class="btn btn-secondary ll-ask-btn">Ask</button></form>' +
    '<p class="form-error ll-ask-error" role="alert" hidden></p>' +
    '<div id="ll-ask-result" class="ll-ask-result" aria-live="polite">' + (current ? lessonAskResultHtml(current.result) : '') + '</div>' +
    freebuffHandoffHtml(payload, 'lesson') +
    '</section>';
}
function lessonAskQuestion(payload) {
  if (!payload || !payload.view) return { title: '', stepLabel: '', prompt: '', stepIndex: 0, questionNumber: 1 };
  const v = payload.view;
  if (payload.mock || v.kind === 'mock') {
    const c = v.current || {};
    return { title: v.title || 'Mock paper', stepLabel: 'Question ' + (c.number || ((v.currentIndex || 0) + 1)) + ' of ' + ((v.questions || []).length || 1) + (c.topicTitle ? ' · ' + c.topicTitle : ''), prompt: c.prompt || v.instructions || '', stepIndex: v.currentIndex || 0, questionNumber: c.number || 1 };
  }
  const lesson = payload.lesson || {}, session = payload.session || {};
  const stage = v.stage || '';
  if (stage === 'pastpaper') {
    const pp = v.pastPaper || {}, pq = pp.current || {};
    return { title: lesson.title || '', stepLabel: 'Past paper ' + (pp.number || 1) + ' of ' + (pp.total || 1) + ' · ' + (pq.sourceLabel || ''), prompt: pq.prompt || '', stepIndex: session.stepIndex || 0, questionNumber: pp.number || 1, sourceLabel: pq.sourceLabel || '', real: !!pq.real };
  }
  const isFinal = stage === 'final' || stage === 'finalFeedback';
  const step = (lesson.steps || [])[session.stepIndex] || {};
  const q = isFinal ? (lesson.finalCheck || {}) : (step.question || {});
  return { title: lesson.title || '', stepLabel: isFinal ? 'Final check' : 'Step ' + ((session.stepIndex || 0) + 1) + ' of ' + ((lesson.steps || []).length + 1) + (step.title ? ' · ' + step.title : ''), prompt: q.prompt || step.teach || '', stepIndex: session.stepIndex || 0, questionNumber: (session.stepIndex || 0) + 1 };
}
function freebuffHandoffKey(payload) {
  if (!payload) return '';
  const q = lessonAskQuestion(payload);
  return [q.title, q.stepLabel, (S.snap && S.snap.data.activeSession && S.snap.data.activeSession.id) || ''].join('|');
}
function freebuffMessage(payload, query) {
  const q = lessonAskQuestion(payload);
  const lines = ['Hi Freebuff, I am studying on OnTask inside Lesson Lock.', 'Lesson or paper: ' + (q.title || 'OnTask lesson'), 'Step or question: ' + (q.stepLabel || ''), '', 'Question: ' + (q.prompt || ''), '']; 
  if (query) lines.push('What I want to understand: ' + query); else lines.push('What I want to understand: please help me with this step. Give a hint or explain the idea first.');
  lines.push('', 'Please help me understand it step by step. Do not just give the final answer.');
  return lines.join('\n');
}
function freebuffHandoffHtml(payload, where) {
  const key = freebuffHandoffKey(payload);
  const h = UI.freebuffHandoff && UI.freebuffHandoff.key === key ? UI.freebuffHandoff : null;
  const status = h ? '<div class="ll-freebuff-status" data-freebuff-status="' + attr(where) + '" role="status">' + esc(h.opened ? 'Ready message copied and Freebuff opened. Paste it there.' : 'Ready message copied for Freebuff. Open Freebuff and paste it.') + '</div>' : '<div class="ll-freebuff-status" data-freebuff-status="' + attr(where) + '" role="status" hidden></div>';
  return '<div class="ll-freebuff' + (where === 'mock' ? ' mock-freebuff' : '') + '"><button type="button" class="btn btn-secondary btn-sm ll-freebuff-btn' + (where === 'mock' ? ' mock-freebuff-btn' : '') + '" data-action="askFreebuff" data-bundle-id="com.freebuff.app">' + icon('spark', 14) + 'Ask Freebuff (lock stays on)</button><p class="ll-freebuff-note">Copies a ready message with this ' + (where === 'mock' ? 'paper and question' : 'lesson title, step and question') + ', then opens Freebuff. Freebuff stays allowed during the lock.</p>' + status + '</div>';
}
/* ---------- whiteboard answer modal (Round 10 + Round 2 OCR) ---------- */
let whiteboardOcrSeq = 0;
function whiteboardNote() { return (window.OnTaskWhiteboard && window.OnTaskWhiteboard.OCR_NOTE) || 'OnTask reads your handwriting offline with Tesseract. Handwriting can misread words, so check the recognised text and fix any misread words before marking. The ink image is kept with the marked answer.'; }
function whiteboardGapText() { return (window.OnTaskWhiteboard && window.OnTaskWhiteboard.GAP) || 'OnTask did not get any text from the handwriting. It will not guess a mark from ink. Type the answer you wrote on the whiteboard, or send the ink image to Freebuff.'; }
function whiteboardMethodLine(rec) {
  const r = rec.recognition || {};
  const m = rec.marker || null;
  const hand = r.method === 'ocr' || r.method === 'ocr-edited';
  const lr = rec.localReader || null;
  const localMark = !!(m && m.mode === 'local-ai');
  const localLine = lr
    ? (lr.read
      ? ' Local AI read the answer (' + (lr.label || 'read by local AI') + (lr.explanation ? ': ' + lr.explanation : '') + '). The mark came from ' + (localMark ? 'the local AI marker against the mark scheme; the app calculated the score.' : 'the mark-scheme rules.')
      : ' Local AI reader was not available (' + (lr.reason || 'not available') + '), so OnTask used its existing reader.')
    : '';
  if (m && m.mode === 'local-ai') {
    return tOr('marker.markedByLocalAI', 'Marked by local AI') + (m.model ? ' · ' + m.model : '') + (hand ? ' from the recognised handwriting text.' : ' from the typed answer.') + (r.method === 'ocr-edited' ? ' You fixed the recognised text before marking.' : '') + ' Ink attached.' + localLine;
  }
  if (m && m.mode === 'ai') {
    return 'Marked by AI' + (m.provider ? ' · ' + m.provider : '') + (m.model ? ' · ' + m.model : '') + (hand ? ' from the recognised handwriting text.' : ' from the typed answer.') + (r.method === 'ocr-edited' ? ' You fixed the recognised text before marking.' : '') + ' Ink attached.' + localLine;
  }
  if (m && m.mode === 'fallback') {
    if (m.provider === 'local' || /local AI/i.test(String(m.reason || ''))) return (currentLanguage() !== 'en' ? tOr('marker.markedByRules', 'Offline fallback used: marked by built-in rules') : 'Offline fallback used: the local AI marker was not available') + (currentLanguage() !== 'en' ? '' : ' (' + (m.reason || 'not available') + ')') + '. ' + (currentLanguage() !== 'en' ? '' : 'Marked by the built-in rules') + (hand ? ' from the recognised handwriting text' : ' from the typed answer') + '. Check each point against your handwriting.' + localLine;
    return 'Offline fallback used: the AI marker was not available (' + (m.reason || 'not available') + '). Marked by key-point matching' + (hand ? ' from the recognised handwriting text' : ' from the typed answer') + '. Check each point against your handwriting.' + localLine;
  }
  if (r.method === 'ocr') return 'Marked from the recognised handwriting text (OCR, no edits). Ink attached. Check any misread words in the recognised text below.' + localLine;
  if (r.method === 'ocr-edited') return 'Marked from the recognised text after you fixed misread words. Ink attached.' + localLine;
  return 'Marked from the typed fallback; check each point against your handwriting. Ink attached.' + localLine;
}
function whiteboardOcrBlockHtml(wb) {
  const o = wb.ocr;
  if (!wb.ink) return '';
  if (!o || o.status === 'reading') {
    const stR = aiMarkerStatus();
    const loc = localReaderStatus();
    const pr = (o && o.progress) || {};
    const secs = Math.max(0, Math.round((Number(pr.elapsedMs) || 0) / 1000));
    const chars = Number(pr.chars) || 0;
    const still = pr.phase === 'streaming' || chars > 0 || secs >= 10;
    let readMsg;
    if (loc && loc.enabled) {
      readMsg = loc.available
        ? 'The local AI reader (' + esc(loc.modelLabel) + ') is reading your ink on this Mac. It only transcribes and explains your writing; the mark still comes from the mark scheme.'
        : 'Local AI reading is on, but it is not available right now (' + esc(loc.reason || 'not available') + '). The existing offline reader is reading your ink instead.';
    } else {
      readMsg = stR && stR.configured ? 'The AI handwriting reader is reading your ink and your answer.' : 'No AI reader is set up, so the offline reader is reading your ink on this Mac. No internet is used. Add a local AI reader or an AI reader in Settings for handwriting in every subject.';
    }
    const stillLine = still
      ? '<p class="wb-ocr-still" data-wb-ocr-still-note>' + (chars > 0
        ? 'The small model is still reading (' + chars + ' characters after ' + secs + ' s). It is making progress, so OnTask keeps waiting.'
        : 'Still reading: the small model is slow on this Mac (' + secs + ' s so far). It is still working, not frozen, so OnTask keeps waiting.') + '</p>'
      : '';
    const head = still ? 'Still reading handwriting…' : 'Reading handwriting…';
    return '<div class="wb-ocr wb-ocr-reading' + (still ? ' is-still-reading' : '') + '" data-wb-ocr-status="reading"' + (still ? ' data-wb-ocr-still="true"' : '') + ' role="status"><p class="eyebrow">' + icon('book', 14) + ' ' + head + '</p><p>' + readMsg + '</p>' + stillLine + '</div>';
  }
  if (o.status === 'unsure') {
    return '<div class="wb-ocr wb-ocr-unsure" data-wb-ocr-status="unsure" role="status"><p class="eyebrow">' + icon('rotate', 14) + ' Could not read your handwriting with confidence</p><p>' + esc(o.reason || 'I am not sure I read all of your marks correctly. Please write it again clearly, or type the answer in the box.') + '</p><p class="form-hint">OnTask will not guess a mark. Write it again more clearly on the whiteboard, or type the answer below. Reader: ' + esc(o.engine || 'handwriting reader') + (o.fallbackNote ? '. ' + esc(o.fallbackNote) : '') + '.</p></div>';
  }
  if (o.status === 'error') {
    const stE = aiMarkerStatus();
    return '<div class="wb-ocr wb-ocr-error" data-wb-ocr-status="error" role="note"><p class="eyebrow">' + icon('x', 14) + ' Could not read the handwriting</p><p>' + esc(o.error || o.reason || 'The reader could not read this image.') + '</p><p class="form-hint">' + esc(whiteboardGapText()) + (stE && !stE.configured ? ' No AI reader is set up: add one in Settings to read handwriting in every subject.' : '') + '</p></div>';
  }
  const text = String(o.text || '');
  const has = !!text.trim();
  const localRead = o.engineKind === 'local-ai';
  const aiRead = o.engineKind === 'ai-vision';
  const readerLabel = localRead ? ' · local AI reader' : (aiRead ? ' · AI reader' : ' · offline reader');
  return '<div class="wb-ocr" data-wb-ocr-status="done" data-local-reader-label="' + attr(localRead ? 'local-ai' : (o.localFallback ? 'local-ai-unavailable' : 'existing-reader')) + '"><p class="eyebrow">' + icon('check', 14) + ' Recognised handwriting' + readerLabel + '</p>' +
    '<div class="wb-ocr-text' + (has ? '' : ' is-empty') + '" data-wb-ocr-text>' + (has ? esc(text) : 'No words were recognised. Write the words you wrote in the box below, or send the ink to Freebuff.') + '</div>' +
    '<p class="form-hint">Reader: ' + esc(o.engine || (localRead ? 'local AI' : 'tesseract.js offline')) + ' · confidence ' + Math.round(Number(o.confidence) || 0) + '%. ' + (localRead ? 'Read by the local AI model from the image. It only transcribes and explains; the mark still comes from the mark scheme. Check every word, number and symbol in the box below and fix any misread words before marking.' : (aiRead ? 'Read by AI from the image. Check every word, number and symbol in the box below and fix any misread words before marking.' : 'Handwriting can be misread: check every word and number in the box below and fix any misread words before marking.')) + '</p>' +
    (o.explanation ? '<p class="wb-ocr-explain" data-wb-ocr-explain>' + esc(o.explanation) + '</p>' : '') +
    (o.confidenceNote ? '<p class="wb-ocr-fallback" data-wb-confidence-note role="note">' + esc(o.confidenceNote) + '</p>' : '') +
    (o.localSlow ? '<p class="wb-ocr-fallback wb-ocr-slow" data-wb-ocr-slow role="note">' + esc(o.fallbackNote || 'The small model was slow, so OnTask read your handwriting roughly with the offline Tesseract reader. Check the recognised text and fix any misread words before marking.') + '</p>' : (o.fallbackNote ? '<p class="wb-ocr-fallback" data-wb-ocr-fallback role="note">' + esc(o.fallbackNote) + '</p>' : '')) +
    (o.localFallback ? '<p class="wb-ocr-fallback" data-local-reader-unavailable role="note">Local AI reader not available. OnTask used its existing offline reader.</p>' : '') + '</div>';
}
function whiteboardDynamicHtml() {
  const wb = UI.whiteboard; if (!wb || !wb.open) return '';
  const rec = wb.result && wb.result.record;
  const o = wb.ocr;
  let status = '';
  if (wb.ink && wb.ink.image) {
    status = '<div class="wb-ink-saved"><p class="eyebrow">' + icon('check', 14) + ' Ink saved from the whiteboard</p><img class="wb-ink-img" alt="Your handwritten whiteboard answer" src="' + attr(wb.ink.image) + '"><p class="form-hint">' + (wb.ink.strokes || 0) + ' ink stroke' + ((wb.ink.strokes || 0) === 1 ? '' : 's') + ' captured. This image is kept with your marked answer.</p></div>';
  } else {
    status = wb.typeInstead
      ? '<p class="wb-wait">' + icon('edit', 14) + ' Typing instead of using the pen. Write your answer in the box below and mark it. You can still write on the whiteboard if you want.</p>'
      : '<p class="wb-wait">' + icon('book', 14) + ' Write with a pen, mouse or trackpad on the whiteboard, then press <strong>Done</strong>. OnTask will read your handwriting on this Mac, and you can check or fix the text before marking.</p>' +
        '<div class="wb-type-row"><button type="button" class="btn btn-secondary btn-sm" data-action="whiteboardTypeInstead">' + icon('edit', 15) + ' Type instead (no pen)</button><span class="form-hint">No pen? Type your answer instead. OnTask still marks it point by point.</span></div>';
  }
  const ocrBlock = whiteboardOcrBlockHtml(wb);
  let result = '';
  if (rec) {
    const pts = (rec.points || []).map(p => '<li class="' + (p.earned ? 'is-earned' : 'is-missed') + '">' + (p.earned ? icon('check', 14) : icon('x', 14)) + '<span>' + esc(p.label) + '</span><span class="wb-point-mark">' + (p.earned ? 'earned' : 'missing') + (p.marks ? ' · ' + p.marks : '') + '</span>' + (p.reason ? '<span class="wb-point-reason">' + esc(p.reason) + '</span>' : '') + '</li>').join('');
    const missing = (rec.missingPoints && rec.missingPoints.length) ? '<div class="wb-missing"><h4>Missing mark-scheme points</h4><ul>' + rec.missingPoints.map(m => '<li>' + esc(m) + '</li>').join('') + '</ul></div>' : '';
    const teachList = (rec.teachPoints && rec.teachPoints.length) ? rec.teachPoints : (rec.missingPoints || []).map(m => ({ label: m, tip: 'Include this point clearly in a full-mark answer.' }));
    const teach = teachList.length ? '<div class="wb-teach"><p class="eyebrow">' + icon('book', 14) + ' Teach the missing points</p><ul>' + teachList.map(t => '<li><strong>' + esc(t.label) + '</strong><span>' + esc(t.tip || 'Include this point clearly in a full-mark answer.') + '</span></li>').join('') + '</ul>' + (rec.model ? '<p class="wb-model"><strong>Model answer:</strong> ' + nl2br(rec.model) + '</p>' : '') + (rec.reteach ? '<p class="wb-reteach">' + nl2br(rec.reteach) + '</p>' : '') + '<button type="button" class="btn btn-primary btn-lg" data-action="whiteboardRetry">' + icon('rotate', 17) + ' Try this question again</button></div>' : '<p class="wb-full-marks">' + icon('spark', 15) + ' Every mark-scheme point earned.</p>';
    const aiMark = rec.marker && (rec.marker.mode === 'ai' || rec.marker.mode === 'local-ai');
    const markNote = (rec.points && rec.points.length && !aiMark) ? '<p class="wb-mark-note" data-mark-note>Marking is key-point matching. It can miss nuance; it is not examiner-level marking.</p>' : '';
    const markerLine = markerNoteHtml(rec.marker, 'wb-marker');
    const markUnsure = rec.markingUnsure && rec.markingNote ? '<p class="wb-mark-unsure" data-wb-mark-unsure role="note">' + icon('rotate', 14) + ' ' + esc(rec.markingNote) + '</p>' : '';
    const workedAns = String(rec.model || rec.expected || '').trim();
    const worked = (!rec.correct && workedAns) ? '<div class="wb-worked" data-wb-worked><p class="eyebrow">' + icon('book', 14) + ' Worked answer on the whiteboard</p><p>' + nl2br(workedAns) + '</p>' + (rec.why ? '<p class="wb-worked-why">' + nl2br(rec.why) + '</p>' : '') + (rec.reteach ? '<p class="wb-reteach">' + nl2br(rec.reteach) + '</p>' : '') + '</div>' : '';
    result = '<div class="wb-result" data-wb-result><div class="wb-result-head"><p class="eyebrow">' + icon('check', 15) + ' Marked against the mark scheme</p><h3 class="wb-result-score">' + (rec.awarded || 0) + ' / ' + (rec.total || 0) + ' marks</h3>' + (rec.sourceLabel ? '<p class="wb-result-source">' + esc(rec.sourceLabel) + (rec.real ? ' · Real past paper' : ' · Original exam-style') + '</p>' : '') + '<p class="wb-result-sum">' + esc(rec.summary || '') + '</p>' + markerLine + markUnsure + '</div>' + (pts ? '<ul class="wb-points">' + pts + '</ul>' : '') + missing + (rec.why ? '<p class="wb-feedback">' + nl2br(rec.why) + '</p>' : '') + worked + teach + markNote + '<div class="wb-result-actions"><button type="button" class="btn btn-secondary" data-action="whiteboardClose">Close whiteboard</button></div><p class="wb-result-method">' + esc(whiteboardMethodLine(rec)) + '</p></div>';
  }
  let form = '';
  const ocrReady = !!(o && (o.status === 'done' || o.status === 'error' || o.status === 'unsure'));
  if (((wb.ink && wb.ink.image && ocrReady) || wb.typeInstead) && !rec) {
    const hasInk = !!(wb.ink && wb.ink.image && ocrReady);
    const raw = hasInk && o.status === 'done' ? String(o.text || '') : '';
    const label = hasInk ? (raw.trim() ? (wb.maths ? 'Recognised maths — check or fix it' : 'Recognised text — fix any misread words') : (wb.maths ? 'Type the maths answer' : 'Type the answer you wrote')) : (wb.maths ? 'Your maths answer' : 'Type your answer');
    const hint = hasInk
      ? (raw.trim()
        ? 'Check this against your handwriting. Edit anything the reader misread, then mark. OnTask marks this answer against the mark scheme; equivalent forms count.'
        : (wb.maths ? 'The pen reader was unsure, so OnTask will not guess. Write it again more clearly, or type the answer in the maths box below.' : 'OnTask did not get reliable text from the ink. Type what you wrote so OnTask can mark it, or send the ink to Freebuff.'))
      : 'Type or build your maths answer instead of using the pen. OnTask marks it point by point against the mark scheme and shows what is missing.';
    const freebuffBtn = hasInk ? '<button type="button" class="btn btn-secondary btn-lg wb-freebuff-btn" data-action="whiteboardFreebuff">' + icon('spark', 16) + ' Send ink image to Freebuff</button>' : '';
    const mathAttrs = wb.maths ? ' data-math-answer' : '';
    const toolbar = wb.maths ? mathToolbarHtml() : '';
    const preview = wb.maths ? '<div class="math-preview" data-math-preview aria-live="polite"><span class="math-preview-empty">Rendered maths appears here as you type.</span></div>' : '';
    const controlCls = 'textarea' + (wb.maths ? ' math-input' : '');
    const controlInput = wb.maths ? ' data-math-input' : '';
    const placeholder = wb.maths ? 'Type or build the maths answer, e.g. 3\\sqrt{2} or 6 - 3\\sqrt{3}' : (hasInk ? 'Check the recognised words or type what you wrote on the whiteboard.' : 'Type your answer here.');
    form = '<form class="wb-fallback" data-form="whiteboardMark" novalidate><div class="field' + (wb.maths ? ' math-answer-box' : '') + '"' + mathAttrs + '><label for="wb-typed">' + label + '</label>' + toolbar + '<textarea class="' + controlCls + '" id="wb-typed" name="answer" rows="5" maxlength="6000" placeholder="' + attr(placeholder) + '" data-input="whiteboardTyped"' + controlInput + '>' + esc(hasInk ? (wb.typed || '') : '') + '</textarea>' + preview + '<p class="form-hint">' + esc(hint) + '</p></div><p class="form-error" role="alert" hidden></p><div class="wb-fallback-actions"><button type="submit" class="btn btn-primary btn-lg">' + icon('check', 18) + ' Mark this answer</button>' + freebuffBtn + '</div>' + (wb.freebuff ? '<p class="wb-freebuff-status" role="status">' + esc(wb.freebuff) + '</p>' : '') + '</form>';
  } else if (wb.ink && wb.ink.image && (!o || o.status === 'reading')) {
    form = '<div class="wb-fallback wb-form-wait"><p class="form-hint">The edit box will appear here after the reader finishes. You can still send the ink to Freebuff once the ink is saved.</p></div>';
  } else if (rec) {
    form = wb.freebuff ? '<p class="wb-freebuff-status" role="status">' + esc(wb.freebuff) + '</p>' : '';
  }
  return status + ocrBlock + result + form;
}
function whiteboardFreebuffHtml() {
  const wb = UI.whiteboard; if (!wb || !wb.open) return '';
  if (!wb.freebuffInfo) return wb.freebuff ? '<p class="wb-freebuff-status" role="status">' + esc(wb.freebuff) + '</p>' : '';
  const f = wb.freebuffInfo;
  return '<div class="wb-freebuff-saved" data-wb-freebuff-saved><p class="eyebrow">' + icon('spark', 14) + ' Freebuff handoff folder saved</p>' +
    '<p class="wb-freebuff-files"><code>ink.png</code> + <code>question.md</code> (question and mark scheme) + <code>prompt.txt</code> are in:</p>' +
    '<p><code class="wb-freebuff-path">' + esc(f.folder || '') + '</code></p>' +
    '<p class="form-hint">' + esc(f.opened ? 'The prompt with this folder path was copied and Freebuff was opened. Paste the prompt into Freebuff so it can read ink.png and mark it point by point.' : 'The prompt with this folder path was copied. Open Freebuff and paste the prompt so it can read ink.png and mark it point by point.') + '</p></div>';
}
function runWhiteboardOcr(wb, ink) {
  const seq = ++whiteboardOcrSeq;
  wb.ocr = { status: 'reading', progress: { phase: 'waiting', elapsedMs: 0, chars: 0 } };
  renderWhiteboardDynamic();
  let offProgress = null;
  if (typeof api !== 'undefined' && api && typeof api.onWhiteboardReadProgress === 'function') {
    offProgress = api.onWhiteboardReadProgress((p) => {
      const cur = UI.whiteboard;
      if (!cur || !cur.open || cur !== wb || seq !== whiteboardOcrSeq) return;
      if (!cur.ocr || cur.ocr.status !== 'reading') return;
      cur.ocr = Object.assign({}, cur.ocr, { progress: p || {} });
      renderWhiteboardDynamic();
    });
  }
  const stopProgress = function () { if (offProgress) { try { offProgress(); } catch (e) {} offProgress = null; } };
  wb.stopReadProgress = stopProgress;
  api.readWhiteboard(ink.image, { strokes: ink.strokeData || ink.strokesData || [], maths: !!wb.maths }).then((res) => {
    stopProgress();
    if (wb.stopReadProgress === stopProgress) wb.stopReadProgress = null;
    const cur = UI.whiteboard;
    if (!cur || !cur.open || cur !== wb || seq !== whiteboardOcrSeq) return;
    if (res && res.ok && res.text) {
      cur.ocr = { status: 'done', text: String(res.text || ''), confidence: Number(res.confidence) || 0, engine: res.engine || '', engineKind: res.engineKind || '', readBy: res.readBy || '', ms: Number(res.ms) || 0, fallbackNote: res.fallbackNote || '', explanation: res.explanation || '', confidenceNote: res.confidenceNote || '', localFallback: !!res.localFallback, localSlow: !!res.localSlow, label: res.label || '' };
      cur.typed = cur.ocr.text;
      cur.ocrEdited = false;
    } else if (res && res.unsure) {
      cur.ocr = { status: 'unsure', reason: res.reason || res.error || 'I am not sure I read all of your marks. Please write it again clearly, or type the answer in the box.', engine: res.engine || '', confidence: Number(res.confidence) || 0, engineKind: res.engineKind || '', fallbackNote: res.fallbackNote || '' };
      cur.typed = '';
    } else {
      cur.ocr = { status: 'error', error: (res && (res.error || res.reason || res.gap)) || 'The handwriting reader could not read this image.', fallbackNote: (res && res.fallbackNote) || '', localFallback: !!(res && res.localFallback), localSlow: !!(res && res.localSlow) };
      cur.typed = '';
    }
    renderWhiteboardDynamic();
    const ta = document.getElementById('wb-typed'); if (ta) { try { ta.focus(); } catch (e) {} }
  }).catch((e) => {
    stopProgress();
    if (wb.stopReadProgress === stopProgress) wb.stopReadProgress = null;
    const cur = UI.whiteboard;
    if (!cur || cur !== wb || seq !== whiteboardOcrSeq) return;
    cur.ocr = { status: 'error', error: errText(e) || 'The handwriting reader could not read this image.' };
    cur.typed = '';
    renderWhiteboardDynamic();
  });
}
function renderWhiteboardDynamic() {
  const box = document.getElementById('whiteboard-dynamic');
  if (box) box.innerHTML = whiteboardDynamicHtml();
  const fb = document.getElementById('whiteboard-freebuff');
  if (fb) fb.innerHTML = whiteboardFreebuffHtml();
  if (UI.whiteboard && UI.whiteboard.open && UI.whiteboard.maths) {
    const el = document.getElementById('wb-typed');
    if (el) updateMathPreview(el);
  }
}
function refreshWhiteboard() {
  if (!S.snap) return;
  if (S.snap.flags && S.snap.flags.phase !== 'idle' && S.snap.flags.phase !== 'recall') renderLock();
  else { renderApp(); }
  if (UI.whiteboard && UI.whiteboard.open && UI.whiteboard.maths) {
    const el = document.getElementById('wb-typed');
    if (el) updateMathPreview(el);
  }
}
function whiteboardIsMaths(payload) {
  return lessonIsMaths(payload && payload.lesson);
}
function whiteboardPanelHtml() {
  const wb = UI.whiteboard; if (!wb || !wb.open) return '';
  const lan = (wb.lanUrls && wb.lanUrls.length) ? wb.lanUrls[0] : '';
  const lanMore = (wb.lanUrls && wb.lanUrls.length > 1) ? '<p class="form-hint" data-wb-lan-more>Other addresses for this Mac: ' + wb.lanUrls.slice(1).map(esc).join(', ') + '</p>' : '';
  return '<div class="wb-overlay" data-wb-overlay><div class="wb-panel" role="dialog" aria-modal="true" aria-label="Write your answer on the whiteboard">' +
    '<header class="wb-head"><div><p class="eyebrow">' + icon('spark', 14) + ' Whiteboard answer' + (wb.pastPaper ? ' · ' + (wb.pastPaper.real ? 'Real past paper' : 'Original exam-style') : '') + '</p><h2 class="wb-title">Write your answer</h2>' + (wb.pastPaper && wb.pastPaper.sourceLabel ? '<p class="wb-source">' + esc(wb.pastPaper.sourceLabel) + '</p>' : '') + '<p class="wb-prompt">' + esc((wb.title ? wb.title + ' · ' : '') + (wb.prompt || '')) + '</p></div><button type="button" class="btn btn-secondary wb-close-btn" data-action="whiteboardClose" aria-label="Close whiteboard">' + icon('x', 16) + ' Close</button></header>' +
    '<div class="wb-body"><div class="wb-board-col"><details class="wb-wifi"><summary>' + icon('week', 14) + '<strong>Use a pen on the Surface over Wi-Fi</strong><span class="wb-wifi-sum">Address and setup</span></summary><div class="wb-wifi-body"><span>On the Mac this page is also shown below. On the Surface open the address below on the same Wi-Fi.</span><span>OnTask listens on all local interfaces (0.0.0.0). If the Surface cannot open it, check both devices are on the same Wi-Fi and allow incoming connections for OnTask in macOS System Settings → Network → Firewall (and Local Network access if macOS asks). The address is refreshed each time you open the whiteboard. No Vercel or internet needed.</span></div></details><div class="wb-wifi-url"><span>Surface Wi-Fi address:</span><code class="wb-url">' + esc(lan || 'Mac Wi-Fi address not found; use the whiteboard below') + '</code>' + lanMore + '</div>' +
    '<iframe id="whiteboard-frame" class="wb-frame" src="' + attr(wb.frameUrl) + '" title="OnTask local whiteboard — pen, eraser, undo, clear, done"></iframe></div>' +
    '<div class="wb-side"><div id="whiteboard-dynamic">' + whiteboardDynamicHtml() + '</div><div id="whiteboard-freebuff">' + whiteboardFreebuffHtml() + '</div></div></div></div>';
}

function lockPlannerStripHtml() {
  const d = S.snap && S.snap.derived; const t = d && d.plannerToday; if (!t) return '';
  const exam = (t.exams || []).find(e => !e.passed);
  const comp = (t.competitions || []).find(c => !c.passed);
  const next = t.next;
  return '<div class="ll-planner-strip" aria-label="Trial Revision Planner inside the lock">' + icon('target', 13) +
    '<span class="ll-ps-next"><strong>Next block:</strong> ' + esc(next ? next.title : 'none left today') + '</span>' +
    (exam ? '<span>' + esc(exam.title) + ': ' + (exam.daysUntil <= 0 ? 'today' : 'in ' + exam.daysUntil + ' days') + '</span>' : '') +
    (comp ? '<span>' + esc(comp.title) + ': ' + (comp.daysUntil <= 0 ? 'today' : 'in ' + comp.daysUntil + ' days') + '</span>' : '') + '</div>';
}
function mockLockHtml() {
  const payload = S.snap.activeLesson, view = payload && payload.view;
  if (!view) return '<div class="lesson-lock mock-lock"><div class="ll-wrap"><p class="ll-loading">Opening your mock paper…</p></div></div>';
  const now = (S.snap.flags && S.snap.flags.serverNow) || Date.now();
  const remaining = Math.max(0, Math.ceil(((view.deadline || 0) - now) / 1000));
  const timeUp = !!view.timeUp || remaining <= 0;
  const questions = view.questions || [], current = view.current || {};
  const idx = Math.max(0, Math.min(questions.length - 1, Number(view.currentIndex) || 0));
  const num = current.number || idx + 1, total = questions.length || 1;
  const submitted = !!current.submitted;
  const result = current.result || null;
  const trackLabel = String(view.track || '').toUpperCase();
  const path = questions.map((q, i) => '<span class="ll-step mock-step' + (q.submitted ? ' is-done' : '') + (i === idx ? ' is-current' : '') + '" aria-hidden="true">' + (q.submitted ? icon('check', 14) : (i + 1)) + '</span>').join('');
  const pct = Math.round(Math.max(0, Math.min(1, ((view.submittedCount || 0) + (submitted ? 0 : 0)) / Math.max(1, total))) * 100);
  const timeClass = remaining <= 300 ? ' is-low' : '';
  const timer = '<div class="mock-timer-box' + timeClass + '" aria-live="polite"><span class="mock-timer-label">' + icon('clock', 14) + 'Time left</span><strong class="mock-timer" data-mock-timer aria-label="Mock paper time left">' + minutesToClock(remaining) + '</strong><span class="mock-timer-sub">' + esc(view.paperCode || '') + ' · ' + (view.durationMin || 0) + ' min · ' + (view.marksTotal || 0) + ' marks</span></div>';
  let qbody = '';
  if (submitted && result) {
    const pts = current.kind === 'written' && result.points && result.points.length ? '<div class="ll-points mock-points-live"><p class="eyebrow">Mark scheme — key points</p><ul>' + result.points.map(p => '<li class="' + (p.earned ? 'is-hit' : 'is-miss') + '">' + (p.earned ? icon('check', 14) : '<span class="ll-point-dot" aria-hidden="true"></span>') + '<span class="ll-point-body"><span class="ll-point-label">' + esc(p.label) + ' (' + p.marks + ' mark' + (p.marks === 1 ? '' : 's') + ' · ' + (p.earned ? 'earned' : 'missed') + ')</span>' + (p.reason ? '<span class="ll-point-reason">' + esc(p.reason) + '</span>' : '') + '</span></li>').join('') + '</ul></div>' : '';
    const isChoiceMock = current.kind !== 'written' && current.inputType === 'choice';
    const mockMarker = isChoiceMock ? '<p class="ll-marker is-rules" data-marker="exact">' + icon('check', 14) + ' Multiple-choice answers are checked exactly against the correct option.</p>' : markerNoteHtml(result.marker, 'mock-marker');
    const mockUnsure = result.markingNote ? '<p class="ll-mark-unsure" data-mark-unsure role="note">' + esc(result.markingNote) + '</p>' : '';
    const mockTeach = (!result.correct && result.teachPoints && result.teachPoints.length) ? '<div class="ll-teach-points" data-teach-points><p class="eyebrow">' + icon('book', 14) + ' Targeted re-teach</p><ul>' + result.teachPoints.map(t => '<li><strong>' + esc(t.label) + '</strong><span>' + esc(t.tip || 'Include this point clearly.') + '</span></li>').join('') + '</ul></div>' : '';
    qbody = '<section class="ll-card ll-feedback mock-feedback ' + (result.correct ? 'is-correct' : 'is-reteach') + '" aria-labelledby="ll-heading">' +
      '<p class="eyebrow">' + icon('check', 15) + ' Submitted · marked ' + (result.awarded || 0) + ' / ' + (result.total || current.marks || 0) + '</p>' +
      '<h1 class="ll-heading" id="ll-heading">' + esc(current.topicTitle || 'Question ' + num) + '</h1>' +
      '<p class="ll-feedback-sum"><strong>' + esc(result.summary || '') + '</strong></p>' +
      '<p class="mock-given">Your answer: <span>' + esc(String(current.given || '').slice(0, 500)) + '</span></p>' +
      (current.kind !== 'written' && result.expected != null ? '<p class="mock-given">Correct answer: <span>' + esc(String(result.expected)) + '</span></p>' : '') +
      mockMarker + mockUnsure + pts + mockTeach +
      '<div class="ll-actions">' + (timeUp || view.lastQuestion ? '<button type="button" class="btn btn-primary btn-lg" data-action="mockFinish" data-autofocus>Finish paper and see report ' + icon('arrowRight', 18) + '</button>' : '<button type="button" class="btn btn-primary btn-lg" data-action="mockNext" data-autofocus>Next question ' + icon('arrowRight', 18) + '</button>') + '</div></section>';
  } else if (timeUp) {
    qbody = '<section class="ll-card mock-timeup" aria-labelledby="ll-heading"><p class="eyebrow">' + icon('clock', 15) + ' Time is up</p><h1 class="ll-heading" id="ll-heading">Time ran out on this paper.</h1><p class="ll-feedback-sum">You cannot submit more answers. Finish the paper to see your score, time taken, weak topics and redo buttons.</p><div class="ll-actions"><button type="button" class="btn btn-primary btn-lg" data-action="mockFinish" data-autofocus>Finish paper and see report ' + icon('arrowRight', 18) + '</button></div></section>';
  } else {
    let fields = '';
    const inputType = current.kind === 'written' ? 'written' : (current.inputType || 'text');
    if (inputType === 'written') {
      fields = '<div class="field"><label for="mock-answer">Your working and answer</label><textarea class="textarea ll-answer-area" id="mock-answer" name="answer" rows="6" maxlength="6000" placeholder="Show your working or proof. OnTask marks the key points you earn." data-autofocus required></textarea><p class="form-hint">' + (current.marks || 1) + ' marks. Include clear working or reasoning: each key point you hit earns its marks. You can submit once.</p></div>';
    } else if (inputType === 'choice') {
      fields = '<fieldset class="ll-choice-field"><legend class="sr-only">Choose one answer</legend><div class="ll-choices">' + (current.options || []).map((o, i) => '<label class="ll-choice"><input type="radio" name="answer" value="#' + i + '"' + (i === 0 ? ' data-autofocus' : '') + ' required><span class="ll-choice-key" aria-hidden="true">' + String.fromCharCode(65 + i) + '</span><span class="ll-choice-text">' + esc(o) + '</span></label>').join('') + '</div></fieldset>';
    } else {
      fields = '<div class="field"><label for="mock-answer">Your answer</label><div class="ll-answer-row"><input class="input ll-answer-input" id="mock-answer" name="answer" type="text" ' + (inputType === 'numeric' ? 'inputmode="decimal" ' : '') + 'autocomplete="off" spellcheck="false" placeholder="' + (inputType === 'numeric' ? 'Type a number' : 'Type your answer') + '" data-autofocus required>' + (current.unit ? '<span class="ll-unit">' + esc(current.unit) + '</span>' : '') + '</div><p class="form-hint">' + (current.marks || 1) + ' mark' + ((current.marks || 1) === 1 ? '' : 's') + '. ' + (current.unit ? 'Give the unit shown, or include the unit you used. ' : '') + (inputType === 'numeric' ? 'Exact value or within the allowed tolerance.' : 'Spelling matters.') + '</p></div>';
    }
    qbody = '<section class="ll-card ll-question mock-question" aria-labelledby="ll-heading">' +
      '<p class="eyebrow">' + icon('target', 15) + ' Question ' + num + ' of ' + total + ' · ' + (current.marks || 1) + ' mark' + ((current.marks || 1) === 1 ? '' : 's') + (current.topicTitle ? ' · ' + esc(current.topicTitle) : '') + '</p>' +
      '<h1 class="ll-heading" id="ll-heading">' + esc(view.title || 'Mock paper') + '</h1>' +
      '<div class="ll-question-prompt">' + nl2br(current.prompt || '') + '</div>' +
      '<form class="ll-answer-form mock-answer-form" data-form="mockAnswer" novalidate>' + fields + '<p class="form-error" role="alert" hidden></p><div class="ll-actions"><button type="submit" class="btn btn-primary btn-lg">Submit answer ' + icon('arrowRight', 18) + '</button><button type="button" class="btn btn-secondary btn-lg wb-open-btn" data-action="whiteboardOpen">' + icon('book', 17) + ' Write your answer</button><span class="form-hint">You can submit each answer once. The paper is saved to History when it ends.</span></div></form></section>';
  }
  return '<div class="lesson-lock mock-lock"><div class="ll-wrap">' +
    '<div class="ll-head"><div class="ll-head-copy"><p class="ll-subject">' + esc(trackLabel) + ' mock paper · ' + esc(view.paperCode || '') + ' · ' + esc(view.format || '') + '</p><h2 class="ll-title">' + esc(view.title || 'Mock paper') + '</h2></div><div class="ll-step-count" aria-live="polite"><strong>Question ' + num + ' of ' + total + '</strong><span>' + (view.submittedCount || 0) + ' submitted · ' + (view.marksTotal || 0) + ' marks</span></div></div>' +
    lockPlannerStripHtml() +
    '<div class="mock-topbar"><div class="ll-path-wrap"><div class="ll-path" role="img" aria-label="Mock paper progress: question ' + num + ' of ' + total + '">' + path + '</div><div class="ll-progress" aria-hidden="true"><span style="width:' + pct + '%"></span></div></div>' + timer + '</div>' +
    lockSlotHtml() + freebuffHandoffHtml(payload, 'mock') +
    '<main class="ll-main">' + qbody + '</main>' +
    '<footer class="ll-foot"><span>' + icon('lock', 13) + 'Other apps are closed. Only OnTask and Freebuff are allowed while this mock paper runs.</span><button type="button" class="ll-end-link mock-end-link" data-action="mockFinish">Finish paper and see report</button></footer>' +
    '<div id="whiteboard-root">' + whiteboardPanelHtml() + '</div>' +
    '</div></div>';
}
function richStepExtrasHtml(lesson, step, session) {
  const cs = !!(lesson && (lesson.csCourse || lesson.dtCourse));
  const mth = lessonIsMaths(lesson) && !(lesson && lesson.proofTrack);
  const rh = v => cs ? csNl2br(v) : (mth ? mathNl2br(v) : nl2br(v));
  const re = v => cs ? csHtml(v) : (mth ? mathHtml(v) : esc(v));
  const styles = step.styles || {};
  const openAttr = session && Number(session.stepIndex) === 0 ? ' open' : '';
  let html = '<details class="rich-ways" data-rich-styles' + openAttr + '><summary>' + icon('spark', 14) + ' See this another way: analogy, method and picture</summary><div class="rich-way-grid">';
  if (styles.analogy) html += '<div class="rich-way"><p class="eyebrow">Analogy</p><p>' + rh(styles.analogy) + '</p></div>';
  if (styles.formal) html += '<div class="rich-way"><p class="eyebrow">Method</p><p>' + rh(styles.formal) + '</p></div>';
  if (styles.visual) html += '<div class="rich-way rich-way-picture"><p class="eyebrow">Picture</p><div class="rich-visual">' + styles.visual + '</div></div>';
  html += '</div></details>';
  const f = step.faded;
  if (f && f.answer) {
    const stepIdx = session && session.stepIndex != null ? Number(session.stepIndex) : 0;
    html += '<details class="rich-faded" data-rich-faded><summary>' + icon('edit', 14) + ' Faded example: complete the last step</summary>' +
      '<p class="rich-faded-prompt">' + rh(f.prompt || 'Complete the last step.') + '</p>' +
      '<div class="rich-faded-steps">' + (f.steps || []).map((s, i) => '<p class="rich-faded-step"><span class="rich-step-num">' + (i + 1) + '</span><span>' + re(s) + '</span></p>').join('') + '</div>' +
      '<form class="rich-faded-form" data-form="richFaded" data-step-index="' + stepIdx + '" novalidate><div class="field"><label for="rich-faded-input">Last step</label><div class="ll-answer-row"><input class="input ll-answer-input" id="rich-faded-input" name="faded" type="text" autocomplete="off" spellcheck="false" placeholder="Type the last step"><button type="submit" class="btn btn-secondary">' + icon('check', 16) + ' Check</button></div><p class="form-hint">' + re(f.hint || 'Use the line above.') + '</p></div><p class="form-error" role="alert" hidden></p><div class="rich-faded-result" aria-live="polite" hidden></div></form></details>';
  }
  return html;
}
function richTeachBackHtml(lesson) {
  let points = Array.isArray(lesson.teachBack) ? lesson.teachBack : [];
  if (!points.length && lesson.recap && Array.isArray(lesson.recap.points)) points = lesson.recap.points;
  const need = Math.max(1, Math.ceil(points.length * 0.6));
  return '<div class="rich-teachback" data-rich-teachback><p class="eyebrow">' + icon('spark', 15) + ' Teach it back</p><h2 class="rich-teachback-title">Explain it in your own words</h2><p class="ll-teach-text">Imagine you are teaching a friend. Write a full sentence or two that includes at least ' + need + ' key idea' + (need === 1 ? '' : 's') + ' from this lesson. OnTask checks the ideas, not the exact words.</p>' +
    '<form class="rich-teachback-form" data-form="richTeachBack" novalidate><div class="field"><label class="sr-only" for="rich-teachback-input">Your explanation</label><textarea class="textarea" id="rich-teachback-input" name="teachBack" rows="4" maxlength="1500" placeholder="Explain the main idea as if you were teaching a friend." required></textarea></div><p class="form-error" role="alert" hidden></p><div class="ll-actions"><button type="submit" class="btn btn-secondary">' + icon('check', 16) + ' Check my explanation</button></div></form><div class="rich-teachback-result" aria-live="polite" hidden></div></div>';
}
function pastPaperPanelHtml(lesson, view, payload) {
  const pp = view.pastPaper || {}, q = pp.current || {}, res = pp.result || null;
  const total = pp.total || 0, number = pp.number || 1, real = !!q.real;
  const isMaths = lessonIsMaths(lesson);
  const isCs = !!(lesson && (lesson.csCourse || lesson.dtCourse));
  const mh = v => isCs ? csNl2br(v) : (isMaths ? mathNl2br(v) : nl2br(v));
  const me = v => isCs ? csHtml(v) : (isMaths ? mathHtml(v) : esc(v));
  const badge = '<span class="pp-badge ' + (real ? 'is-real' : 'is-original') + '">' + (real ? 'Real past paper' : 'Original exam-style') + '</span>';
  const srcLine = real ? (q.sourceLabel || 'Real past paper') : 'Original exam-style question written for OnTask (not a published past paper)';
  const listening = q.listening || null;
  const listenState = UI.listening || {};
  if (!res && listening && listening.kind === 'read-aloud' && !(listenState.id === q.id && listenState.started)) {
    const phrases = Array.isArray(listening.spokenCheck) ? listening.spokenCheck : [];
    const checks = listenState.id === q.id ? (listenState.checks || {}) : {};
    const allChecked = phrases.length > 0 && phrases.every(function (_, i) { return !!checks[i]; });
    const checkHtml = phrases.map(function (p, i) {
      return '<li><label class="ll-listen-check"><input type="checkbox" data-change="listeningCheck" data-qid="' + attr(q.id) + '" data-idx="' + i + '"' + (checks[i] ? ' checked' : '') + '><span><strong>' + esc(p.es) + '</strong> <em>' + esc(p.en) + '</em></span></label></li>';
    }).join('');
    const listenBody = '<div class="pp-listening-task" data-listening-task>' +
      '<div class="ll-reteach ll-inline-reteach"><p class="eyebrow">' + icon('book', 15) + ' Read-aloud listening task</p><p>' + esc(listening.note || 'The real exam has audio. OnTask has no audio file.') + '</p></div>' +
      '<p class="ll-teach-text">' + esc(listening.instruction || 'Read the official transcript aloud, then answer without looking back.') + '</p>' +
      '<div class="ll-example pp-transcript"><p class="eyebrow">' + icon('book', 15) + ' Official transcript</p><p>' + nl2br(listening.transcript || '') + '</p></div>' +
      '<div class="pp-spoken-check" data-spoken-check><p class="eyebrow">' + icon('spark', 14) + ' Spoken-aloud check</p><p class="form-hint">Tick each phrase after you have said it aloud clearly in Spanish.</p><ul class="ll-listen-phrases">' + checkHtml + '</ul></div>' +
      '<div class="ll-actions"><button type="button" class="btn btn-primary btn-lg" data-action="listeningStart"' + (allChecked ? ' data-autofocus' : ' disabled') + '>' + icon('check', 18) + ' I read it aloud — hide transcript and start question</button></div>' +
      '<p class="form-hint">' + (allChecked ? 'The transcript will be hidden. Answer the question from memory, like in the real listening exam.' : 'Tick every spoken-aloud key phrase to continue. You can read the transcript again before you start.') + '</p></div>';
    return '<section class="ll-card pp-card pp-listening" data-past-paper="' + (real ? 'real' : 'original') + '" data-listening="read-aloud" aria-labelledby="ll-heading">' +
      '<p class="eyebrow">' + icon('target', 15) + ' Past paper question ' + number + ' of ' + total + ' · ' + (real ? 'Real past paper' : 'Original exam-style') + '</p>' +
      '<h1 class="ll-heading" id="ll-heading">' + (real ? 'Past paper question · read-aloud listening' : 'Original exam-style question') + '</h1>' +
      '<div class="pp-source-line">' + badge + '<strong class="pp-source">' + esc(srcLine) + '</strong></div>' +
      (real && q.paperTitle ? '<p class="pp-paper-title">' + esc(q.paperTitle) + '</p>' : '') + listenBody + '</section>';
  }
  let body = '';
  if (!res) {
    body = (listening ? '<div class="ll-reteach ll-inline-reteach" data-listening-note><p class="eyebrow">' + icon('book', 15) + ' Read-aloud listening task</p><p>' + esc(listening.note || 'The real exam has audio. OnTask has no audio file.') + '</p></div>' : '') +
      '<p class="ll-teach-text">Answer this exam question on your whiteboard. OnTask reads your handwriting offline, marks it point by point against the mark scheme, shows the marks and what is missing, and lets you retry.</p>' +
      (q.context ? '<div class="ll-example pp-context"><p class="eyebrow">' + icon('book', 15) + ' Context from the paper</p><p>' + mh(q.context) + '</p></div>' : '') +
      '<div class="ll-question-prompt pp-prompt">' + mh(q.prompt || '') + '</div>' +
      '<p class="form-hint">Worked answers and mark points stay hidden until you try. You can retry on the whiteboard, or type instead if you have no pen.</p>' +
      '<div class="ll-actions"><button type="button" class="btn btn-primary btn-lg" data-action="whiteboardOpen" data-autofocus>' + icon('book', 18) + ' Answer on whiteboard</button><button type="button" class="btn btn-secondary btn-lg" data-action="whiteboardOpen" data-mode="type">' + icon('edit', 17) + ' Type instead</button></div>';
  } else {
    const pts = (res.points || []).map(p => '<li class="' + (p.earned ? 'is-earned' : 'is-missed') + '">' + (p.earned ? icon('check', 14) : icon('x', 14)) + '<span>' + esc(p.label) + '</span><span class="wb-point-mark">' + (p.earned ? 'earned' : 'missing') + (p.marks ? ' · ' + p.marks : '') + '</span>' + (p.reason ? '<span class="wb-point-reason">' + esc(p.reason) + '</span>' : '') + '</li>').join('');
    const missing = (res.missingPoints && res.missingPoints.length) ? '<div class="wb-missing"><h4>Missing mark-scheme points</h4><ul>' + res.missingPoints.map(m => '<li>' + esc(m) + '</li>').join('') + '</ul></div>' : '';
    const ppUnsure = res.markingNote ? '<p class="ll-mark-unsure" data-mark-unsure role="note">' + esc(res.markingNote) + '</p>' : '';
    const ppTeach = (!res.correct && res.teachPoints && res.teachPoints.length) ? '<div class="ll-teach-points" data-teach-points><p class="eyebrow">' + icon('book', 14) + ' Targeted re-teach</p><ul>' + res.teachPoints.map(t => '<li><strong>' + esc(t.label) + '</strong><span>' + esc(t.tip || 'Include this point clearly.') + '</span></li>').join('') + '</ul></div>' : '';
    body = '<div class="pp-result" data-pp-result><p class="eyebrow">' + icon('check', 15) + ' Marked point by point against the mark scheme</p><h3 class="pp-score">' + (res.awarded || 0) + ' / ' + (res.total || 0) + ' marks</h3><p class="pp-sum">' + esc(res.summary || '') + '</p>' +
      markerNoteHtml(res.marker, 'pp-marker') + ppUnsure + (pts ? '<ul class="wb-points pp-points">' + pts + '</ul>' : '') + missing +
      (res.model ? '<div class="pp-model"><p class="eyebrow">Worked answer</p><p>' + mh(res.model) + '</p></div>' : '') +
      (res.why ? '<p class="wb-feedback">' + mh(res.why) + '</p>' : '') + ppTeach +
      (!res.correct && res.reteach ? '<div class="ll-reteach"><p class="eyebrow">Remember this</p><p>' + mh(res.reteach) + '</p></div>' : '') +
      (q.marksNote ? '<p class="form-hint">' + esc(q.marksNote) + '</p>' : '') +
      (Array.isArray(q.levelBands) && q.levelBands.length ? '<div class="pp-level-bands" data-level-bands><p class="eyebrow">Real mark-scheme bands</p><ul>' + q.levelBands.map(function (b) { return '<li><strong>' + esc((b.level || '') + (b.marks || b.range ? ' · ' + (b.marks || b.range) + ' marks' : '')) + '</strong> <span>' + esc(b.descriptor || '') + '</span></li>'; }).join('') + '</ul></div>' : '') + '</div>' +
      '<div class="ll-actions"><button type="button" class="btn btn-primary btn-lg" data-action="lessonAdvance" data-autofocus>' + (number < total ? 'Next past paper question' : 'Finish past-paper questions') + ' ' + icon('arrowRight', 18) + '</button><button type="button" class="btn btn-secondary btn-lg" data-action="whiteboardOpen">' + icon('rotate', 17) + ' Try again on the whiteboard</button><button type="button" class="btn btn-quiet btn-lg" data-action="whiteboardOpen" data-mode="type">' + icon('edit', 17) + ' Type instead</button></div>' +
      '<p class="form-hint">Attempt ' + (res.attempts || 1) + '. Retry on the whiteboard as many times as you like before moving on. You can only move on after a real attempt.</p>';
  }
  return '<section class="ll-card pp-card" data-past-paper="' + (real ? 'real' : 'original') + '" aria-labelledby="ll-heading">' +
    '<p class="eyebrow">' + icon('target', 15) + ' Past paper question ' + number + ' of ' + total + ' · ' + (real ? 'Real past paper' : 'Original exam-style') + '</p>' +
    '<h1 class="ll-heading" id="ll-heading">' + (real ? 'Past paper question' : 'Original exam-style question') + '</h1>' +
    '<div class="pp-source-line">' + badge + '<strong class="pp-source">' + esc(srcLine) + '</strong></div>' +
    (real && q.paperTitle ? '<p class="pp-paper-title">' + esc(q.paperTitle) + '</p>' : '') +
    (q.examMarks && q.examMarks !== q.marks ? '<p class="form-hint">Full exam allocation: ' + q.examMarks + ' marks. OnTask marks this on ' + q.marks + ' key points from the published mark scheme.</p>' : '') +
    (q.marksNote && !res ? '<p class="form-hint">' + esc(q.marksNote) + '</p>' : '') + body + '</section>';
}
function lessonLockHtml() {
  const f = S.snap.flags, payload = S.snap.activeLesson;
  if (payload && (payload.mock || (payload.view && payload.view.kind === 'mock'))) return mockLockHtml();
  if (!payload || !payload.lesson || !payload.view) return '<div class="lesson-lock"><div class="ll-wrap"><p class="ll-loading">Opening your lesson…</p></div></div>';
  const lesson = payload.lesson, view = payload.view, session = payload.session || {};
  const isMaths = lessonIsMaths(lesson);
  const stage = view.stage, total = view.pathTotal || view.totalSteps || 1, num = view.pathNumber || view.stepNumber || 1;
  const steps = lesson.steps || [];
  const step = steps[session.stepIndex] || null;
  const isFinal = stage === 'final' || stage === 'finalFeedback';
  const ppView = view.pastPaper || null;
  const ppTotalN = ppView && ppView.total ? ppView.total : 0;
  const ppStart = Number(view.pastPaperStart) || 0;
  const liveMastery = view.mastery || session.mastery || null;
  const pct = stage === 'done' ? 100 : Math.round(Math.max(0, Math.min(1, (num - 1) / Math.max(1, total))) * 100);
  const path = Array.from({ length: total }, (_, i) => { const n = i + 1; const done = n < num || stage === 'done'; const current = n === num && stage !== 'done'; const isPP = ppStart > 0 && n > ppStart; return '<span class="ll-step' + (isPP ? ' is-pastpaper' : '') + (done ? ' is-done' : '') + (current ? ' is-current' : '') + (stage === 'done' ? ' is-done' : '') + '" aria-hidden="true" title="' + (isPP ? 'Past paper question' : 'Lesson question') + '">' + (done ? icon('check', 14) : (isPP ? icon('target', 11) : n)) + '</span>'; }).join('');
  let section = '';
  if (stage === 'teach' && session.goBackFinal && lesson.finalCheck) {
    const fq = lesson.finalCheck;
    const fm = v => (lesson.csCourse || lesson.dtCourse) ? csNl2br(v) : (isMaths ? mathNl2br(v) : nl2br(v));
    section = '<section class="ll-card ll-teach" aria-labelledby="ll-heading">' +
      '<div class="ll-reteach-first" role="note"><p class="eyebrow">' + icon('rotate', 14) + ' Re-teach the exact step that broke</p><p>Read why the final step broke, then try a fresh final-check question on the same skill.</p></div>' +
      '<p class="eyebrow">' + icon('book', 15) + ' Question ' + num + ' of ' + total + ' · Final check re-teach</p>' +
      '<h1 class="ll-heading" id="ll-heading">Re-teach this step</h1>' +
      (fq.why ? '<p class="ll-teach-text">' + fm(fq.why) + '</p>' : '') +
      (fq.model ? '<div class="ll-example"><p class="eyebrow">' + icon('spark', 15) + ' Worked answer</p><p>' + fm(fq.model) + '</p></div>' : '') +
      (fq.reteach ? '<div class="ll-reteach"><p class="eyebrow">Re-teach this exact step</p><p>' + fm(fq.reteach) + '</p></div>' : '') +
      '<p class="form-hint">Next you will answer a fresh final-check question on the same skill.</p>' +
      '<div class="ll-actions"><button type="button" class="btn btn-primary btn-lg" data-action="lessonAdvance" data-autofocus>Try a fresh question ' + icon('arrowRight', 18) + '</button></div></section>';
  } else if (stage === 'teach' && step) {
    const tf = v => (lesson.csCourse || lesson.dtCourse) ? csNl2br(v) : ((isMaths && !lesson.proofTrack) ? mathNl2br(v) : plainSourceHtml(v));
    const workedPathHtml = (step.worked && step.worked.length) ? '<div class="ll-example ll-worked-path" data-worked-path><p class="eyebrow">' + icon('spark', 15) + ' Step-by-step path</p><ol>' + step.worked.map(function (w) { return '<li><span>' + tf(w.text) + '</span>' + (w.why ? ' <small>' + tf(w.why) + '</small>' : '') + '</li>'; }).join('') + '</ol></div>' : '';
    const anotherWayHtml = (!view.reteachFirst && view.reminder && step.styles && (step.styles.analogy || step.styles.formal)) ? '<div class="ll-reteach ll-another-way" data-another-way><p class="eyebrow">' + icon('spark', 15) + ' Another way to see it</p><p>' + tf(step.styles.analogy || step.styles.formal) + '</p></div>' : '';
    section = '<section class="ll-card ll-teach" aria-labelledby="ll-heading">' +
      (view.reteachFirst ? '<div class="ll-reteach-first" role="note"><p class="eyebrow">' + icon('rotate', 14) + ' Re-teach first</p><p>You missed this topic before. Read this explanation first, then try the question again.</p>' + (view.reteachReminder ? '<p class="ll-reteach-line">' + esc(view.reteachReminder) + '</p>' : '') + '</div>' : '') +
      '<p class="eyebrow">' + icon('book', 15) + ' Question ' + num + ' of ' + total + ' · ' + (view.reteachFirst ? 'Re-teach' : 'Learn') + (step.hard ? ' · harder' : '') + '</p>' +
      '<h1 class="ll-heading" id="ll-heading">' + esc(step.title) + '</h1>' +
      (!view.reteachFirst && view.reminder ? '<div class="ll-reteach ll-inline-reteach"><p class="eyebrow">' + icon('rotate', 15) + ' Go back to the explanation</p><p>' + ((lesson.csCourse || lesson.dtCourse) ? csNl2br(view.reminder) : (isMaths ? mathNl2br(view.reminder) : nl2br(view.reminder))) + '</p></div>' : '') +
      anotherWayHtml +
      '<p class="ll-teach-text">' + ((lesson.csCourse || lesson.dtCourse) ? csNl2br(step.teach) : ((isMaths && !lesson.proofTrack) ? mathNl2br(step.teach) : plainSourceHtml(step.teach))) + '</p>' +
      (step.example ? '<div class="ll-example"><p class="eyebrow">' + icon('spark', 15) + ' Worked example</p><p>' + ((lesson.csCourse || lesson.dtCourse) ? csNl2br(step.example) : ((isMaths && !lesson.proofTrack) ? mathNl2br(step.example) : plainSourceHtml(step.example))) + '</p></div>' : '') +
      workedPathHtml +
      (lesson.rich ? richStepExtrasHtml(lesson, step, session) : '') +
      (view.levelNote ? '<p class="ll-level-note">' + icon('spark', 14) + esc(view.levelNote) + '</p>' : '') +
      '<div class="ll-actions"><button type="button" class="btn btn-primary btn-lg" data-action="lessonAdvance" data-autofocus>Try a question ' + icon('arrowRight', 18) + '</button></div></section>';
  } else if ((stage === 'question' || stage === 'final') && (stage === 'final' ? lesson.finalCheck : step && step.question)) {
    const retryQ = session.retry && session.retry.question ? session.retry.question : null;
    const q = retryQ || (stage === 'final' ? lesson.finalCheck : step.question);
    section = '<section class="ll-card ll-question" aria-labelledby="ll-heading">' +
      '<p class="eyebrow">' + icon('target', 15) + ' Question ' + num + ' of ' + total + ' · ' + (isFinal ? 'Final check' : (view.tries > 0 ? 'Try again' : 'Try it')) + (view.hard || q.hard ? ' · harder' : '') + (view.tries > 0 ? ' · attempt ' + (view.tries + 1) + ' of ' + view.maxTries : '') + '</p>' +
      '<h1 class="ll-heading" id="ll-heading">' + (retryQ ? ('Fresh question on the same skill' + (isFinal ? ' · Final check' : '')) : (isFinal ? 'Final check: show what you know.' : esc(step.title))) + '</h1>' +
      (view.reminder && view.tries > 0 ? '<div class="ll-reteach ll-inline-reteach"><p class="eyebrow">' + icon('rotate', 15) + ' Let us try it a different way</p><p>' + ((lesson.csCourse || lesson.dtCourse) ? csNl2br(view.reminder) : (isMaths ? mathNl2br(view.reminder) : nl2br(view.reminder))) + '</p></div>' : '') +
      (q.pathSteps && q.pathSteps.length ? '<div class="ll-example ll-path-steps" data-path-steps><p class="eyebrow">' + icon('spark', 15) + ' Step-by-step path</p><ol>' + q.pathSteps.map(function (s) { return '<li><span>' + ((lesson.csCourse || lesson.dtCourse) ? csNl2br(s) : (isMaths ? mathNl2br(s) : plainSourceHtml(s))) + '</span></li>'; }).join('') + '</ol><p class="form-hint">These lines are done for you. Now complete the last step on your own.</p></div>' : '') +
      '<div class="ll-question-prompt">' + ((lesson.csCourse || lesson.dtCourse) ? csNl2br(q.prompt) : ((isMaths && !lesson.proofTrack) ? mathNl2br(q.prompt) : plainSourceHtml(q.prompt))) + '</div>' +
      '<form class="ll-answer-form" data-form="lessonAnswer" novalidate>' + lessonQuestionHtml(q, isFinal, view.tries, isMaths, !!(lesson.csCourse || lesson.dtCourse)) +
      '<p class="form-error" role="alert" hidden></p><div class="ll-actions"><button type="submit" class="btn btn-primary btn-lg">' + (isFinal ? 'Check final answer' : 'Check answer') + ' ' + icon('arrowRight', 18) + '</button><button type="button" class="btn btn-secondary btn-lg wb-open-btn" data-action="whiteboardOpen">' + icon('book', 17) + ' Write your answer</button><span class="form-hint">OnTask marks your answer. There is no “I got it right” button.</span></div></form></section>';
  } else if ((stage === 'feedback' || stage === 'finalFeedback') && view.lastFeedback) {
    section = lessonFeedbackHtml(lesson, view, session, isFinal);
  } else if (stage === 'recap') {
    section = '<section class="ll-card ll-recap" aria-labelledby="ll-heading"><p class="eyebrow">' + icon('spark', 15) + ' Question ' + num + ' of ' + total + ' · Recap</p><h1 class="ll-heading" id="ll-heading">Let us bring it together.</h1><p class="ll-teach-text">Read each point once more before the final check. This is where it clicks.</p>' +
      '<ul class="ll-recap-list">' + ((lesson.recap && lesson.recap.points) || []).map(p => '<li>' + icon('check', 16) + '<span>' + ((isMaths || lesson.csCourse) ? (lesson.csCourse ? csHtml(p) : mathHtml(p)) : plainSourceHtml(p)) + '</span></li>').join('') + '</ul>' +
      richTeachBackHtml(lesson) +
      '<div class="ll-actions"><button type="button" class="btn btn-primary btn-lg" data-action="lessonAdvance" data-autofocus>Start final check ' + icon('arrowRight', 18) + '</button></div></section>';
  } else if (stage === 'pastpaper' && ppView && ppView.current) {
    section = pastPaperPanelHtml(lesson, view, payload);
  } else if (stage === 'done') {
    const totalQ = view.questionTotal || lesson.totalQuestions || (steps.length + 1);
    const learned = steps.filter(s => !s.practice).map(s => s.title).slice(0, 24).concat(['Recap', 'Final check', 'Past paper questions']);
    const ppDone = (view.pastPaperSummary && view.pastPaperSummary.total) ? view.pastPaperSummary : (ppView && ppView.total ? ppView : null);
    const ppDoneHtml = ppDone ? '<div class="ll-done-pp" data-done-past-paper><p class="eyebrow">' + icon('target', 15) + ' Past paper questions · ' + (ppDone.attempted || 0) + ' of ' + ppDone.total + ' attempted</p><p class="ll-done-pp-score"><strong>' + (ppDone.awarded || 0) + ' / ' + (ppDone.maxMarks || 0) + ' marks</strong> from the mark schemes</p><ul class="ll-done-pp-list">' + (ppDone.questions || []).map(q => '<li><span class="pp-mini-badge ' + (q.real ? 'is-real' : 'is-original') + '">' + (q.real ? 'Real past paper' : 'Original exam-style') + '</span><span class="ll-done-pp-src">' + esc(q.sourceLabel || '') + '</span><strong>' + (q.awarded || 0) + ' / ' + (q.total || 0) + '</strong></li>').join('') + '</ul></div>' : '';
    const confetti = Array.from({ length: 14 }, (_, i) => '<span class="ll-confetti" style="--i:' + i + '" aria-hidden="true"></span>').join('');
    section = '<section class="ll-card ll-done" aria-labelledby="ll-heading"><div class="ll-confetti-wrap" aria-hidden="true">' + confetti + '</div><div class="ll-done-mark">' + icon('spark', 34) + '</div><p class="eyebrow">Question ' + total + ' of ' + total + ' · Lesson complete</p><h1 class="ll-heading" id="ll-heading">You did it. Lesson complete.</h1><p class="ll-teach-text">You learned ' + esc(lesson.title) + ' at ' + esc(view.levelLabel || lessonLevelLabel(lesson.level)) + '. You reached mastery: ' + (session.mastery ? esc(String(session.mastery.credited || 0) + ' of ' + (session.mastery.needCorrect || 20) + ' correct answers, every queued skill answered right twice more') : '20 correct answers and every queued skill answered right twice more') + '.</p>' +
      '<div class="ll-done-stats"><div><strong>' + (session.firstTryCorrect || 0) + ' / ' + totalQ + '</strong><span>right first try</span></div><div><strong>' + (session.questionsCompleted || 0) + ' / ' + totalQ + '</strong><span>questions completed</span></div><div><strong>' + (session.reteachCount || 0) + '</strong><span>' + ((session.reteachCount || 0) === 1 ? 're-teach' : 're-teaches') + '</span></div><div><strong>' + esc(fmtLessonTime((f.serverNow - (payload.startedAt || f.serverNow)) / 1000)) + '</strong><span>time learning</span></div></div>' +
      ppDoneHtml +
      '<div class="ll-done-learned"><p class="eyebrow">What you learned</p><ul>' + learned.map(x => '<li>' + icon('check', 15) + '<span>' + esc(x) + '</span></li>').join('') + '</ul></div>' +
      '<div class="ll-actions"><button type="button" class="btn btn-primary btn-lg" data-action="lessonFinish" data-autofocus>Finish and unlock ' + icon('arrowRight', 18) + '</button><span class="form-hint">This releases the lesson lock and saves your summary in Lessons.</span></div></section>';
  } else {
    section = '<section class="ll-card ll-teach"><p class="ll-loading">Loading the next step…</p></section>';
  }
  const trackLabel = lesson.track && window.OnTaskOlympiad ? window.OnTaskOlympiad.trackLabel(lesson.track) : '';
  const subjectLine = (lesson.source === 'generated' ? 'Generated · ' : lesson.source === 'imported' ? 'Imported · ' : '') + (trackLabel ? trackLabel + ' · ' : '') + esc(lesson.subject) + (lesson.track ? ' · Olympiad' : '') + ' · ' + esc(view.levelLabel || lessonLevelLabel(lesson.level));
  const metaLine = (typeof lessonMetaBadges === 'function' && (lesson.mathsCourse || lesson.csCourse || lesson.dtCourse || lesson.papersLabel || lesson.higherOnly || lesson.specPoint || lesson.difficultyLabel || lesson.difficulty || lesson.beyond || lesson.triple || lesson.tripleLabel || lesson.practical || lesson.practicalLabel || lesson.paper || lesson.paperLabel || lesson.caseStudy || lesson.caseStudyLabel || lesson.skills || lesson.skillsLabel || lesson.englishSubject || lesson.englishSubjectLabel || lesson.trialLabel || lesson.tierLabel || lesson.deckTermCount)) ? '<div class="ll-meta">' + lessonMetaBadges(lesson, false) + '</div>' : '';
  const sourceBox = (window.OnTaskLesson && typeof window.OnTaskLesson.sourceLinkHtml === 'function') ? window.OnTaskLesson.sourceLinkHtml(lesson) : '';
  const honestQs = (ppView && Array.isArray(ppView.questions)) ? ppView.questions : [];
  const honestReal = honestQs.filter(function (x) { return x && x.real; }).length;
  const honestOrig = honestQs.length - honestReal;
  const honestyText = honestQs.length === 0
    ? 'Not a past paper: this lesson has no past-paper questions. All practice is written by OnTask from the lesson content.'
    : (honestReal === honestQs.length
      ? 'Real past paper: every past-paper-step question is a real published paper question.'
      : (honestReal > 0
        ? 'Mixed question sources: ' + honestReal + ' real past-paper question' + (honestReal === 1 ? '' : 's') + ' and ' + honestOrig + ' OnTask exam-style original' + (honestOrig === 1 ? '' : 's') + '. Originals are not published past papers.'
        : 'Not a past paper: the past-paper-step questions are OnTask exam-style originals written from the lesson content. They are not published past papers.'));
  const honestyBox = '<p class="ll-honesty" data-lesson-honesty role="note">' + icon('book', 13) + ' <span>' + esc(honestyText) + '</span></p>';
  return '<div class="lesson-lock"><div class="ll-wrap">' +
    '<header class="ll-top"><div class="ll-brand">' + logoMark(30) + '<span class="ll-brand-name">OnTask</span><span class="ll-tag">Lesson Lock</span></div><div class="ll-top-meta"><span class="ll-only">' + icon('lock', 14) + 'OnTask + Freebuff only</span><button type="button" class="ll-freebuff" data-action="openAllowedApp" data-bundle-id="com.freebuff.app">' + icon('spark', 14) + 'Open Freebuff</button></div></header>' +
    '<div class="ll-head"><div class="ll-head-copy"><p class="ll-subject">' + subjectLine + '</p><h2 class="ll-title">' + esc(lesson.title) + '</h2>' + metaLine + '</div><div class="ll-step-count" aria-live="polite"><strong>Question ' + num + ' of ' + total + '</strong><span>' + esc(view.expectedLabel || '20–30 min expected') + ' · ' + esc(view.stageLabel || '') + '</span></div></div>' +
    sourceBox +
    honestyBox +
    lockPlannerStripHtml() +
    '<div class="ll-path-wrap"><div class="ll-path" role="img" aria-label="Lesson progress: question ' + num + ' of ' + total + '">' + path + '</div><div class="ll-progress" aria-hidden="true"><span style="width:' + pct + '%"></span></div>' +
    (liveMastery ? '<p class="ll-mastery-line" data-ll-mastery><strong>Mastery: ' + esc(String(liveMastery.credited || 0)) + ' / ' + esc(String(liveMastery.needCorrect || 20)) + ' correct</strong>' + ((liveMastery.queuePending || 0) > 0 ? ' · ' + esc(String(liveMastery.queuePending)) + ' skill' + (liveMastery.queuePending === 1 ? '' : 's') + ' to answer right twice more' : ' · every skill answered right twice more') + '</p>' : '') +
    (ppTotalN ? '<p class="ll-pp-note">' + icon('target', 12) + ' <span>' + (stage === 'pastpaper' || stage === 'done' ? 'Past paper questions: ' + ((view.pastPaperSummary && view.pastPaperSummary.attempted) || (ppView.attempted || 0)) + ' of ' + ppTotalN + ' done' : ppTotalN + ' past paper question' + (ppTotalN === 1 ? '' : 's') + ' at the end count toward finishing') + '</span></p>' : '') + '</div>' +
    lockSlotHtml() +
    (lesson.source === 'generated' && lesson.accuracyNote ? '<p class="ll-gen-note" role="note">' + icon('spark', 13) + '<span>' + esc(lesson.accuracyNote) + '</span></p>' : '') +
    '<main class="ll-main">' + section + '</main>' +
    lessonAskHtml(payload) +
    '<footer class="ll-foot"><span>' + icon('lock', 13) + 'Other apps are closed. Only OnTask and Freebuff are allowed while this lesson runs.</span><button type="button" class="ll-end-link" data-action="lockOpenHelp">End lesson early' + (view.stage === 'done' ? ' / unlock' : ' (unlock code needed)') + '</button></footer>' +
    '<div id="whiteboard-root">' + whiteboardPanelHtml() + '</div>' +
    '</div></div>';
}
function focusLessonLock() {
  requestAnimationFrame(() => {
    if (!lockRoot.querySelector('.lesson-lock')) return;
    if (UI.lockDialog) return;
    const active = document.activeElement;
    if (active && lockRoot.contains(active) && active.matches && active.matches('input, textarea, button')) {
      // Keep focus on the control the student is typing in across state updates.
      if (active.id === 'lesson-answer' || active.id === 'mock-answer' || active.id === 'lesson-ask' || active.type === 'radio' || active.dataset.action) return;
    }
    const el = lockRoot.querySelector('.lesson-lock [data-autofocus]') || lockRoot.querySelector('#lesson-answer');
    if (el) { try { el.focus({ preventScroll: true }); } catch (e) {} }
  });
}
function studyWebHtml() {
  const st = UI.studyWeb, a = S.snap.data.activeSession, t = activeTask(), f = S.snap.flags;
  const warning = st.status === 'blocked' ? '' : lockSlotHtml();
  let body = '';
  if (st.status === 'blocked') {
    body = '<div class="studyweb-state"><div class="studyweb-state-mark">' + icon('lock', 30) + '</div><h1 class="studyweb-state-title">' + esc(st.host || 'That site') + ' is blocked in Study web.</h1><p class="studyweb-state-copy">It is on your block list for this focus session. Nothing loaded. Try a study site or go back to your task.</p><div class="studyweb-example-row"><button type="button" class="btn btn-lock-ghost" data-action="studyWebClose">Back to focus</button><button type="button" class="btn btn-lock-primary" data-action="focusStudyWebInput">Try another site</button></div></div>';
  } else if (!st.url) {
    const resources = (t && t.resources ? t.resources : []).filter(r => r.url);
    body = '<div class="studyweb-state studyweb-start"><div class="studyweb-state-mark">' + icon('book', 30) + '</div><h1 class="studyweb-state-title">Study web</h1><p class="studyweb-state-copy">Type a web address above. Only OnTask and your study apps are open. Every site on your block list stays closed here, and other browsers cannot run.</p>' +
      (resources.length ? '<div class="studyweb-links"><p class="lock-tools-label">From this task</p><div class="studyweb-example-row">' + resources.map(r => '<button type="button" class="btn btn-lock-ghost btn-sm" data-action="studyWebGo" data-url="' + attr(r.url) + '">' + icon('link', 15) + esc(r.title) + '</button>').join('') + '</div></div>' : '') +
      '<div class="studyweb-links"><p class="lock-tools-label">Useful places to start</p><div class="studyweb-example-row"><button type="button" class="btn btn-lock-ghost btn-sm" data-action="studyWebGo" data-url="https://www.bbc.co.uk/bitesize">BBC Bitesize</button><button type="button" class="btn btn-lock-ghost btn-sm" data-action="studyWebGo" data-url="https://corbettmaths.com">Corbettmaths</button><button type="button" class="btn btn-lock-ghost btn-sm" data-action="studyWebGo" data-url="https://www.thenational.academy">Oak National Academy</button></div></div>' +
      '<div class="studyweb-blocked-list"><p class="lock-tools-label">Blocked right now</p><p>' + esc(S.snap.data.settings.blockedSites.slice(0, 8).join(' · ')) + (S.snap.data.settings.blockedSites.length > 8 ? ' · and more' : '') + '</p></div></div>';
  } else if (st.status === 'error') {
    body = '<div class="studyweb-state"><div class="studyweb-state-mark">' + icon('book', 30) + '</div><h1 class="studyweb-state-title">That page did not load.</h1><p class="studyweb-state-copy">' + esc(st.message || 'Check the address and try again.') + '</p><div class="studyweb-example-row"><button type="button" class="btn btn-lock-primary" data-action="focusStudyWebInput">Try another address</button><button type="button" class="btn btn-lock-ghost" data-action="studyWebClose">Back to focus</button></div></div>';
  } else {
    body = '<div class="studyweb-frame-wrap"><webview id="study-webview" class="studyweb-frame" partition="ontask-study" src="' + attr(st.url) + '" webpreferences="contextIsolation=yes,nodeIntegration=no,sandbox=yes"></webview><div id="studyweb-loading" class="studyweb-loading" role="status">Loading ' + esc(hostOfUrl(st.url)) + '…</div><p class="studyweb-error" id="studyweb-error" hidden></p></div>';
  }
  return '<div class="studyweb-shell"><header class="studyweb-bar"><div class="studyweb-brand">' + logoMark(28) + '<span>Study web</span></div><form class="studyweb-form" data-form="studyWeb" novalidate><label class="sr-only" for="study-web-url">Web address</label><input class="input studyweb-url" id="study-web-url" name="url" type="text" inputmode="url" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Type a web address" value="' + attr(st.status === 'blocked' ? '' : st.url) + '" data-autofocus><button type="submit" class="btn btn-lock-primary btn-sm">Open</button></form><button type="button" class="btn btn-lock-ghost btn-sm" data-action="studyWebClose">' + icon('x', 16) + 'Back to focus</button></header>' + warning + '<div class="studyweb-body">' + body + '</div><p class="studyweb-error" id="studyweb-error-global" role="alert" hidden></p></div>';
}
function attachStudyWeb() {
  const wv = document.getElementById('study-webview'); if (!wv) return;
  const loading = document.getElementById('studyweb-loading');
  const err = document.getElementById('studyweb-error');
  const setLoading = (on, text) => { if (!loading) return; loading.hidden = !on; if (text) loading.textContent = text; };
  wv.addEventListener('did-start-loading', () => { setLoading(true, 'Loading ' + hostOfUrl(UI.studyWeb.url) + '…'); if (err) err.hidden = true; });
  wv.addEventListener('did-stop-loading', () => { setLoading(false); const input = document.getElementById('study-web-url'); if (input) { try { const u = wv.getURL(); if (/^https?:/i.test(u)) { UI.studyWeb.url = u; input.value = u; } } catch (e) {} } });
  wv.addEventListener('did-fail-load', (e) => { if (e && e.errorCode === -3) return; setLoading(false); if (err) { err.textContent = UI.studyWeb.url ? 'That page did not load. Check the address and try again.' : ''; err.hidden = false; } });
  wv.addEventListener('dom-ready', () => { setLoading(false); });
}
function strictWaitHtml() {
  const a = S.snap.data.activeSession, now = S.snap.flags.serverNow;
  const remain = Math.max(0, ((a.strictUntil || now) - now) / 1000);
  const isLesson = !!(S.snap.flags && S.snap.flags.lessonActive);
  return '<div class="lock-screen strict-screen"><div class="lock-glow" aria-hidden="true"></div>' + lockTopHtml('Strict wait') + lockSlotHtml() + '<main class="strict-main"><div class="strict-card"><div class="strict-mark">' + icon('clock', 28) + '</div><p class="eyebrow">Your code was correct</p><h1 class="strict-title">Wait a moment before you stop.</h1><p class="strict-lede">Use this time to decide if you really want to end early. The ' + (isLesson ? 'lesson' : 'session') + ' is still running.</p><div class="strict-countdown" data-strict-countdown>' + minutesToClock(remain) + '</div><p class="strict-hint">The ' + (isLesson ? 'lesson' : 'session') + ' ends when the countdown reaches zero.</p><button type="button" class="btn btn-lock-primary btn-lg" data-action="cancelEarlyExit">' + (isLesson ? 'Back to the lesson' : 'Keep working') + '</button></div></main></div>';
}
function recallHtml() {
  const a = S.snap.data.activeSession, t = activeTask();
  return '<div class="recall-screen"><div class="lock-glow" aria-hidden="true"></div>' + lockTopHtml('Before your break') +
    '<main class="recall-main"><form class="recall-card" data-form="recall" novalidate><p class="eyebrow">' + esc(t ? t.title : 'Focus session') + '</p><h1 class="recall-title">Before your break, close the loop.</h1><p class="recall-lede">No notes. Just what is in your head. This helps your memory and helps your teacher see your thinking.</p>' +
    '<div class="field"><label for="recall-note">What do I remember?</label><textarea class="recall-textarea" id="recall-note" name="recallNote" rows="3" maxlength="2000" placeholder="One line is enough. A fact, a quote, a step." data-autofocus required></textarea></div>' +
    '<div class="field"><label for="teach-back">Explain it back in your own words</label><textarea class="recall-textarea" id="teach-back" name="teachBack" rows="3" maxlength="3000" placeholder="Explain it like you are telling a friend. Two sentences is plenty." required></textarea><p class="form-hint">Required. Explaining it yourself is the step that makes it stick. It is saved with this session.</p></div>' +
    '<p class="form-error" role="alert" hidden></p><div class="recall-actions"><button type="submit" class="btn btn-lock-primary btn-lg">Save and finish ' + icon('arrowRight', 18) + '</button></div><p class="recall-foot">Your notes are saved with this session and travel with your next submission.</p></form></main></div>';
}
function lockDialogHtml() {
  if (!UI.lockDialog) return '';
  const err = UI.lockDialogError ? '<p class="form-error" role="alert">' + esc(UI.lockDialogError) + '</p>' : '<p class="form-error" role="alert" hidden></p>';
  if (UI.lockDialog === 'help') {
    return '<div class="lock-dialog-backdrop" data-lock-backdrop="1"><section class="lock-dialog" role="dialog" aria-modal="true" aria-labelledby="lock-dialog-title" tabindex="-1"><div class="lock-dialog-head"><div><p class="eyebrow">Need a hand?</p><h2 id="lock-dialog-title">Ask for help or end early</h2></div><button type="button" class="icon-btn" data-action="closeLockDialog" aria-label="Close">' + icon('x', 22) + '</button></div>' +
      '<form class="lock-dialog-form" data-form="helpNote" novalidate><div class="field"><label for="help-text">Ask for help</label><textarea class="textarea" id="help-text" name="text" rows="3" maxlength="500" placeholder="What are you stuck on? One line is enough." data-autofocus>' + '</textarea><p class="form-hint">This saves a note for your teacher in OnTask. It does not send a message or pause the session.</p></div>' + (UI.helpSaved ? '<p class="notice notice-ok" role="status">' + icon('check', 16) + 'Saved. Your teacher will see this note with your work pack.</p>' : '') + err + '<div class="lock-dialog-actions"><button type="submit" class="btn btn-primary">Save help note</button></div></form>' +
      '<div class="lock-dialog-end"><p class="eyebrow">' + (S.snap.flags.lessonActive ? 'End this lesson early' : 'End this session early') + '</p><p>' + (S.snap.flags.lessonActive ? 'You need the unlock code from your paper or your teacher. Ending a lesson early saves it as left early in your history.' : 'You need the unlock code from your paper or your study partner. Every early end is logged as a fact, not a failure.') + '</p><button type="button" class="btn btn-danger-ghost" data-action="lockOpenUnlock">Enter unlock code</button></div></section></div>';
  }
  const a = S.snap.data.activeSession;
  const lessonActive = !!(S.snap.flags && S.snap.flags.lessonActive);
  const title = S.snap.flags.requiresCode ? 'Time is up. Enter your unlock code.' : lessonActive ? 'End this lesson early?' : 'End this session early?';
  const copy = S.snap.flags.requiresCode ? 'The timer ended while OnTask was not running. Enter the code to close this session and write your recall note.' : lessonActive ? 'Type the unlock code from your paper or your teacher. If the code is correct, this lesson ends and the Mac unlocks.' + (a && a.strict ? ' Strict mode adds a ' + S.snap.data.settings.strictWaitSeconds + '-second wait first.' : '') : 'Type the unlock code from your paper. If the code is correct, you can write your recall note and finish early.' + (a && a.strict ? ' Strict mode adds a ' + S.snap.data.settings.strictWaitSeconds + '-second wait first.' : '');
  return '<div class="lock-dialog-backdrop" data-lock-backdrop="1"><section class="lock-dialog" role="dialog" aria-modal="true" aria-labelledby="lock-dialog-title" tabindex="-1"><div class="lock-dialog-head"><div><p class="eyebrow">Unlock code</p><h2 id="lock-dialog-title">' + title + '</h2></div><button type="button" class="icon-btn" data-action="closeLockDialog" aria-label="Close">' + icon('x', 22) + '</button></div><p class="lock-dialog-copy">' + esc(copy) + '</p>' +
    '<form class="lock-dialog-form" data-form="unlockSession" novalidate><div class="field"><label for="unlock-code">Unlock code</label><input class="input code-input" id="unlock-code" name="code" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="20 letters and numbers" data-autofocus required><p class="form-hint">Letters and numbers only. Dashes are optional.</p></div>' + err + '<div class="lock-dialog-actions"><button type="button" class="btn btn-ghost" data-action="closeLockDialog">Keep working</button><button type="submit" class="btn btn-primary">Check code</button></div></form></section></div>';
}
function renderLock() {
  const f = S.snap.flags, a = S.snap.data.activeSession;
  if (!a) return;
  const isLesson = !!(a && a.mode === 'lesson');
  let html;
  if (f.phase === 'recall') html = recallHtml();
  else if (f.phase === 'strictWait') html = strictWaitHtml();
  else if (isLesson) html = lessonLockHtml();
  else if (UI.studyWeb.open) html = studyWebHtml();
  else html = focusLockHtml();
  const dlgRoot = UI.lockDialog ? document.getElementById('lock-dialog-root') : null;
  lockRoot.innerHTML = html;
  if (dlgRoot && UI.lockDialog && f.phase === 'locked') lockRoot.appendChild(dlgRoot);
  if (f.phase === 'locked' && !isLesson && UI.studyWeb.open && UI.studyWeb.url && UI.studyWeb.status === 'loading') attachStudyWeb();
  updateLockDialog(false);
  if (isLesson && f.phase === 'locked') focusLessonLock();
}
function updateLockDialog(focus) {
  const root = document.getElementById('lock-dialog-root'); if (!root) return;
  root.innerHTML = lockDialogHtml();
  if (focus) {
    requestAnimationFrame(() => {
      const dlg = root.querySelector('.lock-dialog'); if (!dlg) return;
      const target = dlg.querySelector('[data-autofocus]') || dlg.querySelector('button, input, textarea') || dlg;
      try { target.focus({ preventScroll: false }); } catch (e) {}
    });
  }
}
function openLockDialog(kind) {
  UI.lockDialog = kind; UI.lockDialogError = ''; if (kind === 'help') UI.helpSaved = false;
  if (!document.getElementById('lock-dialog-root')) {
    const div = document.createElement('div'); div.id = 'lock-dialog-root'; lockRoot.appendChild(div);
  }
  updateLockDialog(true);
}
function closeLockDialog() { UI.lockDialog = null; UI.lockDialogError = ''; UI.helpSaved = false; updateLockDialog(false); }
function updateLockTick(p) {
  const a = p.active; if (!a) return;
  const requires = !!p.requiresCode;
  const remaining = (requires || a.authorizedForRecall) ? 0 : Math.max(0, (a.plannedEndsAt - p.serverNow) / 1000);
  const timerEl = lockRoot.querySelector('[data-timer]');
  if (timerEl) timerEl.textContent = minutesToClock(remaining);
  const mockTimerEl = lockRoot.querySelector('[data-mock-timer]');
  if (mockTimerEl && a.kind === 'mock' && a.mock && a.mock.deadline) {
    const mRem = Math.max(0, Math.ceil((a.mock.deadline - p.serverNow) / 1000));
    mockTimerEl.textContent = minutesToClock(mRem);
    const box = mockTimerEl.closest('.mock-timer-box'); if (box) { if (mRem <= 300) box.classList.add('is-low'); else box.classList.remove('is-low'); }
    if (mRem <= 0 && !lockRoot.querySelector('.mock-timeup') && !lockRoot.querySelector('.mock-feedback') && !UI.lockDialog) { renderLock(); return; }
  }
  const frac = a.plannedSeconds ? clampNum(1 - remaining / a.plannedSeconds, 0, 1) : 0;
  const ring = lockRoot.querySelector('[data-ring-progress]');
  if (ring) { const C = Number(ring.dataset.circ) || 879.65; ring.style.strokeDashoffset = (C * (1 - frac)).toFixed(2); }
  const enc = lockRoot.querySelector('.lock-encourage'); if (enc && !requires) enc.textContent = lockEncouragement(frac);
  const strictEl = lockRoot.querySelector('[data-strict-countdown]');
  if (strictEl) strictEl.textContent = minutesToClock(Math.max(0, ((p.strictUntil || p.serverNow) - p.serverNow) / 1000));
  const slot = document.getElementById('session-warning');
  if (slot) {
    const old = (slot.querySelector('.session-warning') || {}).textContent || '';
    const nw = p.warning ? p.warning.message : '';
    if (old !== nw) slot.innerHTML = warningHtml(p.warning);
  }
}
async function goStudyWeb(urlInput) {
  const url = normalizeWebUrl(urlInput);
  const errEl = document.getElementById('studyweb-error-global');
  if (!url) { if (errEl) { errEl.textContent = 'That does not look like a web address. Try bbc.co.uk/bitesize.'; errEl.hidden = false; } else toast('Type a web address first.', 'error'); return; }
  const host = hostOfUrl(url);
  if (isSiteBlocked(host)) {
    UI.studyWeb = { open: true, url: '', status: 'blocked', host: host, message: '' };
    try { await api.recordBlockedSite(host); } catch (e) {}
    renderLock();
    return;
  }
  try { await api.clearWarning(); } catch (e) {}
  UI.studyWeb = { open: true, url: url, status: 'loading', host: host, message: '' };
  renderLock();
}

/* ---------- onboarding and lesson edits ---------- */
function syncEstimateField() {
  const editor = document.getElementById('steps-editor'); const field = document.getElementById('te-estimate-field'); if (!editor || !field) return;
  const hasSteps = Array.from(editor.querySelectorAll('.step-edit-row')).some(row => { const inp = row.querySelector('input[name="stepTitle"]'); return inp && inp.value.trim(); });
  field.hidden = hasSteps;
}
function stepRowDom() {
  const editor = document.getElementById('steps-editor'); if (!editor) return;
  const div = document.createElement('div'); div.innerHTML = stepEditRowHtml({ id: '', title: '', estimateMin: 10 });
  editor.appendChild(div.firstElementChild);
  syncEstimateField();
  const rows = editor.querySelectorAll('.step-edit-row'); const last = rows[rows.length - 1]; const inp = last && last.querySelector('input[name="stepTitle"]'); if (inp) inp.focus();
}

/* ---------- lesson start helper ---------- */
async function startLessonNow(input, btn) {
  if (btn) busyButton(btn, true, 'Starting…');
  UI.lessonError = '';
  try {
    closeAllOverlays();
    UI.studyWeb = { open: false, url: '', status: 'idle', message: '' };
    UI.lessonSummaryId = null;
    await api.startLesson(input);
    await syncSnapshot();
  } catch (e) {
    if (btn) busyButton(btn, false);
    UI.lessonError = errText(e);
    toast(UI.lessonError, 'error');
    renderApp();
  }
}

/* ---------- actions ---------- */
const actions = {
  mathInsert(btn) {
    const box = btn && btn.closest ? btn.closest('[data-math-answer]') : null;
    const input = box && box.querySelector('[data-math-input]');
    if (!input) return;
    const ins = btn.dataset.insert || '';
    const start = typeof input.selectionStart === 'number' ? input.selectionStart : input.value.length;
    const end = typeof input.selectionEnd === 'number' ? input.selectionEnd : start;
    const before = input.value.slice(0, start), after = input.value.slice(end);
    input.value = before + ins + after;
    let pos = start + ins.length;
    const hole = ins.indexOf('{}');
    if (hole >= 0) pos = start + hole + 1;
    try { input.focus(); input.setSelectionRange(pos, pos); } catch (e) {}
    updateMathPreview(input);
    if (typeof input.dispatchEvent === 'function') { try { input.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {} }
  },
  go(btn) { UI.view = btn.dataset.view; closeAllOverlays(); renderApp(); const main = document.getElementById('main'); if (main) { try { main.focus({ preventScroll: true }); } catch (e) {} } },
  goToday() { UI.view = 'today'; closeAllOverlays(); renderApp(); },
  plannerWeek(btn) { UI.plannerWeek = btn.dataset.week === 'B' ? 'B' : 'A'; renderApp(); },
  plannerReset() { UI.plannerWeek = 'A'; renderApp(); },
  async plannerTopic(btn) {
    try { await api.togglePlannerTopic(btn.dataset.subject, btn.dataset.topic); await syncSnapshot(); }
    catch (e) { toast(errText(e), 'error'); }
  },
  async plannerDone(btn) {
    try { await api.completePlannerBlock(btn.dataset.blockId); await syncSnapshot(); toast('Block marked done.'); }
    catch (e) { toast(errText(e), 'error'); }
  },
  async plannerMiss(btn) {
    try { await api.missPlannerBlock(btn.dataset.blockId); await syncSnapshot(); toast('Missed block moved to the next free slot within 3 days.'); }
    catch (e) { toast(errText(e), 'error'); }
  },
  async plannerStartBlock(btn) {
    const P = window.OnTaskPlanner, d = S.snap.derived;
    const block = ((d.planner && d.planner.blocks) || []).find(b => b.id === btn.dataset.blockId);
    if (!block) { toast('That block was not found. Refresh the planner.', 'error'); return; }
    const r = block.resource || {};
    try {
      if (r.type === 'paper' && r.paperId) {
        busyButton(btn, true, 'Opening paper…');
        closeAllOverlays(); UI.mockReportId = null; UI.freebuffHandoff = null;
        await api.startMockPaper({ paperId: r.paperId });
        await syncSnapshot();
        return;
      }
      if (r.type === 'lesson' && r.lessonId) {
        await startLessonNow({ lessonId: r.lessonId, level: (block.subject === 'imo' || block.subject === 'icho') ? 'A' : 'GCSE' }, btn);
        return;
      }
      await startLessonNow({ topic: r.topic || block.title, level: (block.subject === 'imo' || block.subject === 'icho') ? 'A' : 'GCSE', generate: true }, btn);
    } catch (e) { busyButton(btn, false); toast(errText(e), 'error'); }
  },
  async whiteboardOpen(btn) {
    try {
      if (btn) busyButton(btn, true, 'Opening whiteboard…');
      const info = await api.whiteboardInfo();
      if (!info || !info.url) throw new Error('The local whiteboard server is not ready yet. Try again.');
      const payload = S.snap.activeLesson;
      const q = lessonAskQuestion(payload);
      const session = 's' + Date.now() + Math.floor(Math.random() * 1e6);
      const prompt = ((q.title || 'Question') + ': ' + (q.prompt || '')).slice(0, 160);
      const frameUrl = info.url + '&session=' + encodeURIComponent(session) + '&prompt=' + encodeURIComponent(prompt);
      const typeInstead = !!(btn && btn.dataset && btn.dataset.mode === 'type');
      const isPast = !!(payload && payload.view && payload.view.stage === 'pastpaper');
      const pp = isPast ? ((payload.view.pastPaper && payload.view.pastPaper.current) || null) : null;
      UI.whiteboard = { open: true, frameUrl: frameUrl, lanUrls: info.lanUrls || [], session: session, prompt: q.prompt || '', title: q.title || '', ink: null, ocr: null, result: null, typed: '', ocrEdited: false, freebuff: '', freebuffInfo: null, typeInstead: typeInstead, pastPaper: pp, maths: whiteboardIsMaths(payload) };
      refreshWhiteboard();
      if (typeInstead) setTimeout(() => { const ta = document.getElementById('wb-typed'); if (ta) { try { ta.focus(); } catch (e) {} } }, 80);
    } catch (e) { if (btn) busyButton(btn, false); toast(errText(e), 'error'); }
  },
  whiteboardClose() { if (UI.whiteboard && UI.whiteboard.stopReadProgress) { try { UI.whiteboard.stopReadProgress(); } catch (e) {} } whiteboardOcrSeq++; UI.whiteboard = null; refreshWhiteboard(); },
  whiteboardRetry() {
    if (UI.whiteboard && UI.whiteboard.stopReadProgress) { try { UI.whiteboard.stopReadProgress(); } catch (e) {} }
    whiteboardOcrSeq++; UI.whiteboard = null; refreshWhiteboard();
    setTimeout(() => { const el = document.getElementById('lesson-answer') || document.getElementById('mock-answer') || document.querySelector('[data-action="whiteboardOpen"]'); if (el) { try { el.focus(); } catch (e) {} } }, 80);
  },
  whiteboardTypeInstead() {
    const wb = UI.whiteboard; if (!wb || !wb.open) return;
    wb.typeInstead = true;
    renderWhiteboardDynamic();
    setTimeout(() => { const ta = document.getElementById('wb-typed'); if (ta) { try { ta.focus(); } catch (e) {} } }, 40);
  },
  async whiteboardFreebuff(btn) {
    const wb = UI.whiteboard; if (!wb || !wb.ink || !wb.ink.image) { toast('Press Done on the whiteboard first.', 'error'); return; }
    const q = lessonAskQuestion(S.snap.activeLesson);
    if (btn) busyButton(btn, true, 'Saving ink for Freebuff…');
    try {
      const saved = await api.sendInkFreebuff({
        image: wb.ink.image,
        recognisedText: (wb.ocr && wb.ocr.status === 'done' && wb.ocr.text) || wb.typed || '',
        ocrEngine: (wb.ocr && wb.ocr.engine) || '',
        title: q.title || '', prompt: q.prompt || '', stepLabel: q.stepLabel || ''
      });
      let opened = false;
      try { const res = await api.openAllowedApp('com.freebuff.app'); opened = !(res && (res.blocked === true || res.ok === false)); } catch (e) { opened = false; }
      wb.freebuffInfo = Object.assign({}, saved, { opened: opened });
      wb.freebuff = opened
        ? 'Ink PNG, question and mark scheme saved. Prompt copied and Freebuff opened: paste it there.'
        : 'Ink PNG, question and mark scheme saved. Prompt copied: open Freebuff and paste it there.';
      renderWhiteboardDynamic();
    } catch (e) { if (btn) busyButton(btn, false); toast(errText(e), 'error'); }
  },
  goProgress() { UI.view = 'progress'; closeAllOverlays(); renderApp(); },
  closeModal,
  weekPrev() { UI.view = 'week'; UI.weekOffset -= 1; renderApp(); },
  weekNext() { UI.view = 'week'; UI.weekOffset += 1; renderApp(); },
  weekToday() { UI.view = 'week'; UI.weekOffset = 0; renderApp(); },
  async setTheme(btn) { try { await api.updatePreferences({ theme: btn.dataset.theme }); } catch (e) { toast(errText(e), 'error'); } },
  async testAi(btn) {
    const form = document.querySelector('form[data-form="aiSettings"]');
    const patch = form ? {
      provider: formVal(form, 'provider'), baseUrl: formVal(form, 'baseUrl').trim(), model: formVal(form, 'model').trim(),
      visionModel: formVal(form, 'visionModel').trim(), apiKey: formVal(form, 'apiKey').trim()
    } : {};
    const out = document.querySelector('[data-ai-test-result]');
    if (btn) busyButton(btn, true, 'Testing…');
    try {
      const res = await api.testAiConfig(patch);
      const msg = res && res.ok
        ? 'Connection worked' + (res.providerLabel ? ' · ' + res.providerLabel : '') + (res.model ? ' · ' + res.model : '') + (res.ms ? ' (' + Math.round(res.ms) + ' ms)' : '') + '.'
        : 'Could not connect: ' + ((res && (res.reason || res.error)) || 'unknown error');
      UI.aiTest = msg;
      if (out) { out.textContent = msg; out.className = 'ai-test-result ' + (res && res.ok ? 'is-ok' : 'is-bad'); }
      toast(msg, res && res.ok ? undefined : 'error');
    } catch (e) { if (out) { out.textContent = errText(e); out.className = 'ai-test-result is-bad'; } toast(errText(e), 'error'); }
    finally { if (btn) busyButton(btn, false); }
  },
  async testLocalReader(btn) {
    const form = document.querySelector('form[data-form="localReaderSettings"]');
    const enabled = !!(form && form.elements && form.elements.enabled && form.elements.enabled.checked);
    const model = form ? formVal(form, 'localModel') : '';
    const out = document.querySelector('[data-local-test-result]');
    if (btn) busyButton(btn, true, 'Checking…');
    try {
      const res = await api.testLocalReaderConfig({ localRead: enabled, localModel: model });
      const msg = res && res.ok
        ? 'Local reader and marker are ready · ' + (res.modelLabel || '') + ' via ' + (res.backendLabel || 'local') + ' · ' + (res.freeMb != null ? res.freeMb + ' MB free' : '')
        : 'Local reader is not available: ' + ((res && (res.reason || res.error)) || 'unknown reason') + ' The existing reader still works.';
      UI.localReaderTest = msg;
      if (out) { out.textContent = msg; out.className = 'ai-test-result ' + (res && res.ok ? 'is-ok' : 'is-bad'); }
      await syncSnapshot();
      toast(msg, res && res.ok ? undefined : 'error');
    } catch (e) { if (out) { out.textContent = errText(e); out.className = 'ai-test-result is-bad'; } toast(errText(e), 'error'); }
    finally { if (btn) busyButton(btn, false); }
  },
  async testGroqKey(btn) {
    const form = document.querySelector('form[data-form="groqSettings"]');
    const enabled = !!(form && form.elements && form.elements.enabled && form.elements.enabled.checked);
    const key = form ? formVal(form, 'groqApiKey').trim() : '';
    const out = document.querySelector('[data-groq-test-result]');
    if (btn) busyButton(btn, true, 'Checking…');
    try {
      const res = await api.testGroqKey({ groqAi: enabled, groqApiKey: key });
      const msg = res && res.ok
        ? 'Groq key works · ' + (res.model || 'openai/gpt-oss-120b') + ' is ready' + (res.ms ? ' (' + Math.round(res.ms) + ' ms)' : '') + '.'
        : 'Groq key check failed: ' + ((res && (res.reason || res.error)) || 'unknown error');
      UI.groqTest = msg;
      if (out) { out.textContent = msg; out.className = 'ai-test-result ' + (res && res.ok ? 'is-ok' : 'is-bad'); }
      await syncSnapshot();
      toast(msg, res && res.ok ? undefined : 'error');
    } catch (e) { if (out) { out.textContent = errText(e); out.className = 'ai-test-result is-bad'; } toast(errText(e), 'error'); }
    finally { if (btn) busyButton(btn, false); }
  },
  async clearGroqKey() {
    try { await api.saveGroqConfig({ clearGroqKey: true }); UI.groqTest = 'Saved Groq key removed. Groq marking is off until you add a key again.'; await syncSnapshot(); toast('Saved Groq key removed.'); }
    catch (e) { toast(errText(e), 'error'); }
  },
  async clearAiKey() {
    try { await api.saveAiConfig({ clearKey: true }); UI.aiTest = 'Saved API key removed. Offline fallback will be used until you add a key again.'; await syncSnapshot(); toast('Saved API key removed.'); }
    catch (e) { toast(errText(e), 'error'); }
  },
  async onboardStart(btn) {
    busyButton(btn, true, 'Making a code…');
    try { const res = await api.createSetupCode(); UI.onboard.code = res.code; UI.onboard.step = 2; UI.onboard.error = ''; renderOnboarding(); }
    catch (e) { UI.onboard.error = errText(e); renderOnboarding(); }
  },
  async onboardRestartCode(btn) { busyButton(btn, true); try { const res = await api.createSetupCode(); UI.onboard.code = res.code; UI.onboard.error = ''; UI.onboard.step = 2; renderOnboarding(); } catch (e) { UI.onboard.error = errText(e); renderOnboarding(); } },
  onboardWritten() { UI.onboard.step = 3; UI.onboard.error = ''; renderOnboarding(); const el = document.getElementById('ob-code'); if (el) el.focus(); },
  onboardShowCode() {
    const form = document.querySelector('form[data-form="onboard"]');
    if (form && UI.onboard) UI.onboard.fields = { studentName: formVal(form, 'studentName'), className: formVal(form, 'className'), teacherName: formVal(form, 'teacherName') };
    UI.onboard.step = 2; UI.onboard.error = ''; renderOnboarding();
  },
  async onboardSample(btn) {
    busyButton(btn, true, 'Opening sample…');
    try { await api.startSample(); UI.onboard = null; await syncSnapshot(); }
    catch (e) { busyButton(btn, false); UI.onboard.error = errText(e); renderOnboarding(); }
  },
  async resetSample(btn) {
    if (btn.dataset.confirm !== '1') { btn.dataset.confirm = '1'; btn.textContent = 'Tap again to clear the sample'; return; }
    try { await api.resetSample(); UI.onboard = null; UI.view = 'today'; await syncSnapshot(); toast('Sample cleared. Set up your own workspace.'); }
    catch (e) { toast(errText(e), 'error'); }
  },
  addTask() { openTaskEdit({ new: true, forTeacher: false, mode: 'full' }); },
  addTeacherTask() { openTaskEdit({ new: true, forTeacher: true, mode: 'full' }); },
  setLessonLevel(btn) { UI.lessonLevel = btn.dataset.level || 'GCSE'; UI.lessonError = ''; renderApp(); const el = document.querySelector('.level-option[data-level="' + UI.lessonLevel + '"]'); if (el) { try { el.focus({ preventScroll: true }); } catch (e) {} } },
  lessonExample(btn) { UI.lessonQuery = btn.dataset.topic || ''; startLessonNow({ topic: UI.lessonQuery, level: UI.lessonLevel }, btn); },
  startLessonById(btn) { startLessonNow({ lessonId: btn.dataset.lessonId, level: UI.lessonLevel }, btn); },
  generateLesson(btn) { UI.lessonQuery = btn.dataset.topic || UI.lessonQuery || ''; startLessonNow({ topic: UI.lessonQuery, level: UI.lessonLevel, generate: true }, btn); },
  setOlympiadTrack(btn) { UI.olympiadTrack = btn.dataset.track || 'imo'; UI.mockReportId = null; renderApp(); const el = document.querySelector('.oly-track-card[data-track="' + UI.olympiadTrack + '"]'); if (el) { try { el.focus({ preventScroll: true }); } catch (e) {} } },
  generateOlympiad(btn) { const topic = btn.dataset.topic || 'IMO modular arithmetic'; UI.lessonQuery = topic; startLessonNow({ topic: topic, level: 'A', generate: true }, btn); },
  async startMockPaper(btn) {
    const paperId = btn.dataset.paperId; if (!paperId) return;
    const b = btn; if (b) busyButton(b, true, 'Preparing paper…');
    try {
      closeAllOverlays(); UI.mockReportId = null; UI.freebuffHandoff = null;
      UI.studyWeb = { open: false, url: '', status: 'idle', message: '' };
      await api.startMockPaper({ paperId: paperId });
      await syncSnapshot();
    } catch (e) { if (b) busyButton(b, false); toast(errText(e), 'error'); }
  },
  async mockNext(btn) {
    const b = btn; if (b) busyButton(b, true, 'Next…');
    try { await api.advanceMock(); await syncSnapshot(); } catch (e) { if (b) busyButton(b, false); toast(errText(e), 'error'); }
  },
  async mockFinish(btn) {
    const b = btn; if (b) busyButton(b, true, 'Marking…');
    try { await api.finishMockPaper(); await syncSnapshot(); } catch (e) { if (b) busyButton(b, false); toast(errText(e), 'error'); }
  },
  openMockReport(btn) {
    const id = btn.dataset.attemptId; if (!id) return;
    const h = ((S.snap.derived.mockHistory) || []).find(a => a.id === id);
    if (h && h.track) UI.olympiadTrack = h.track;
    UI.mockReportId = id; UI.view = 'olympiad'; UI.lastViewKey = ''; renderApp();
    const el = document.querySelector('.mock-report'); if (el) { try { el.scrollIntoView({ block: 'start' }); } catch (e) {} }
  },
  closeMockReport() { UI.mockReportId = null; renderApp(); },
  async askFreebuff(btn) {
    const payload = S.snap.activeLesson;
    if (!payload || !payload.view) { toast('Open a lesson or mock paper first.', 'error'); return; }
    const query = UI.lessonAsk && UI.lessonAsk.query ? UI.lessonAsk.query : '';
    const message = freebuffMessage(payload, query);
    let opened = false;
    try {
      await api.copyText(message);
      if (btn) busyButton(btn, true, 'Opening…');
      try { const res = await api.openAllowedApp('com.freebuff.app'); opened = !(res && (res.blocked === true || res.ok === false)); } catch (e) { opened = false; }
    } catch (e) { if (btn) busyButton(btn, false); toast(errText(e), 'error'); return; }
    if (btn) busyButton(btn, false);
    UI.freebuffHandoff = { key: freebuffHandoffKey(payload), message: message, copied: true, opened: opened, at: Date.now() };
    Array.prototype.forEach.call(document.querySelectorAll('[data-freebuff-status]'), el => { el.hidden = false; el.textContent = opened ? 'Ready message copied and Freebuff opened. Paste it there.' : 'Ready message copied for Freebuff. Open Freebuff and paste it.'; });
    toast(opened ? 'Copied the message and opened Freebuff. Paste it there.' : 'Copied a ready message for Freebuff. Open Freebuff and paste it.');
  },
  askReadStep(btn) { const card = document.querySelector('.lesson-lock .ll-card'); if (!card) return; try { card.scrollIntoView({ block: 'start' }); } catch (e) {} const h = card.querySelector('.ll-heading'); if (h) { h.setAttribute('tabindex', '-1'); try { h.focus({ preventScroll: true }); } catch (e) {} } },
  async importLessonFile(btn) {
    if (btn) busyButton(btn, true, 'Importing…');
    try {
      const res = await api.importLessonFile();
      if (!res || res.canceled) { if (btn) busyButton(btn, false); return; }
      UI.lessonSubject = 'all'; UI.lessonError = '';
      await syncSnapshot();
      toast('Lesson imported: ' + ((res.lesson && res.lesson.title) || 'new lesson'));
    } catch (e) {
      if (btn) busyButton(btn, false);
      toast(errText(e), 'error');
    }
  },
  async lessonAdvance(btn) {
    busyButton(btn, true);
    try { await api.advanceLesson(); await syncSnapshot(); }
    catch (e) { busyButton(btn, false); toast(errText(e), 'error'); await syncSnapshot(); }
  },
  listeningStart(btn) {
    const payload = S.snap && S.snap.activeLesson;
    const q = payload && payload.view && payload.view.pastPaper && payload.view.pastPaper.current;
    if (!q || !q.listening) return;
    const st = UI.listening && UI.listening.id === q.id ? UI.listening : { id: q.id, started: false, checks: {} };
    const phrases = Array.isArray(q.listening.spokenCheck) ? q.listening.spokenCheck : [];
    const checks = st.checks || {};
    if (phrases.length && !phrases.every(function (_, i) { return !!checks[i]; })) { toast('Tick every spoken-aloud key phrase first.'); return; }
    UI.listening = { id: q.id, started: true, checks: checks };
    renderLock();
  },
  async lessonFinish(btn) {
    busyButton(btn, true, 'Unlocking…');
    try { const res = await api.finishLesson(); UI.view = 'lessons'; UI.lessonSummaryId = res && res.sessionId ? res.sessionId : null; UI.lessonError = ''; UI.lastViewKey = ''; await syncSnapshot(); toast('Lesson complete. The lock is open.'); }
    catch (e) { busyButton(btn, false); toast(errText(e), 'error'); await syncSnapshot(); }
  },
  newLesson() { openModal({ type: 'lessonEdit', lessonId: null }); },
  editLesson(btn) { openModal({ type: 'lessonEdit', lessonId: btn.dataset.lessonId }); },
  async deleteLesson(btn) {
    if (!btn.dataset.confirmed) { btn.dataset.confirmed = '1'; btn.textContent = 'Tap again to delete'; return; }
    try { await api.deleteLesson(btn.dataset.lessonId); await syncSnapshot(); toast('Class lesson deleted.'); }
    catch (e) { toast(errText(e), 'error'); }
  },
  openTask(btn) { openTask(btn.dataset.taskId, btn.dataset.tab || null, btn.dataset.teacher === '1' || UI.view === 'teacher' && btn.closest('.teacher-list')); },
  openTeacherTask(btn) { openTask(btn.dataset.taskId, 'learn', true); },
  openTaskEditFromModal(btn) {
    const m = UI.modal; if (!m) return;
    const t = taskById(m.taskId); if (!t) return;
    const teacherMode = !!m.teacherMode;
    const canFull = teacherMode || t.source === 'self';
    captureWorkDraft();
    openTaskEdit({ taskId: m.taskId, forTeacher: teacherMode, mode: canFull ? 'full' : 'learning', returnToTask: { taskId: m.taskId, tab: UI.taskTab, teacherMode: teacherMode } });
  },
  openSessionSetup(btn) { captureWorkDraft(); UI.workFile = null; openModal({ type: 'sessionSetup', taskId: btn.dataset.taskId, stepId: btn.dataset.stepId || null }); },
  openTaskAndClose(btn) { closeModal(); openTask(btn.dataset.taskId); },
  setTaskTab(btn) {
    captureWorkDraft();
    UI.taskTab = btn.dataset.tab; UI.lastFocusKey = 'tab-' + btn.dataset.tab;
    renderOverlay(false);
    const el = overlayRoot.querySelector('[data-focus-key="tab-' + btn.dataset.tab + '"]'); if (el) { try { el.focus({ preventScroll: true }); } catch (e) {} }
  },
  async toggleStep(btn) {
    captureWorkDraft();
    btn.disabled = true;
    try { await api.setStepDone(btn.dataset.taskId, btn.dataset.stepId, btn.dataset.done === '1'); UI.lastFocusKey = 'step-' + btn.dataset.stepId; }
    catch (e) { btn.disabled = false; toast(errText(e), 'error'); }
  },
  async toggleLearn(btn) {
    captureWorkDraft();
    btn.disabled = true;
    try { await api.setLearnDone(btn.dataset.taskId, btn.dataset.phase, btn.dataset.done === '1'); UI.lastFocusKey = btn.dataset.focusKey || null; }
    catch (e) { btn.disabled = false; toast(errText(e), 'error'); }
  },
  async toggleSelfDone(btn) {
    const t = taskById(btn.dataset.taskId); if (!t) return;
    try { await api.setSelfTaskDone(t.id, t.status !== 'done'); toast(t.status !== 'done' ? 'Marked as done.' : 'Task reopened.'); } catch (e) { toast(errText(e), 'error'); }
  },
  async deleteTask(btn) {
    if (!btn.dataset.confirmed) { btn.dataset.confirmed = '1'; btn.textContent = 'Tap again to delete'; return; }
    const m = UI.modal; if (!m || m.type !== 'task') return;
    const teacherMode = !!m.teacherMode;
    try {
      await api.deleteAssignment(m.taskId, teacherMode);
      if (UI.teacherSelected === m.taskId) { UI.teacherSelected = null; UI.teacherStudent = null; }
      closeModal();
      await syncSnapshot();
      toast(teacherMode ? 'Assignment deleted.' : 'Task deleted.');
    } catch (e) { toast(errText(e), 'error'); }
  },
  addCardFromTask(btn) { const m = UI.modal; openCardEditor(btn.dataset.taskId, null, !!(m && m.teacherMode)); },
  editCardFromTask(btn) { const m = UI.modal; openCardEditor(btn.dataset.taskId, btn.dataset.cardId, !!(m && m.teacherMode)); },
  async deleteCard(btn) {
    if (!btn.dataset.confirmed) { btn.dataset.confirmed = '1'; btn.textContent = 'Tap again to delete'; return; }
    const m = UI.modal; if (!m || m.type !== 'cardEdit') return;
    try { await api.deleteCard(btn.dataset.cardId, !!m.teacherMode); toast('Flashcard deleted.'); const ret = m.returnToTask; UI.modal = null; await syncSnapshot(); if (ret && taskById(ret.taskId)) openTask(ret.taskId, ret.tab, ret.teacherMode); else closeModal(); }
    catch (e) { setFormError(btn.closest('form'), errText(e)); }
  },
  async startReviewFromTask(btn) {
    captureWorkDraft(); UI.taskTab = 'recall';
    startReview({ mode: btn.dataset.mode === 'assignmentAll' ? 'assignmentAll' : 'assignmentDue', assignmentId: btn.dataset.taskId });
  },
  startReview(btn) { startReview({ mode: btn.dataset.mode || 'due', assignmentId: btn.dataset.assignmentId, cardId: btn.dataset.cardId }); },
  reviewShowAnswer() { if (!UI.review || UI.review.busy) return; UI.review.shown = true; renderOverlay(false); focusReviewTarget(); },
  async rateCard(btn) {
    const r = UI.review; if (!r || r.busy || !r.shown) return;
    const rating = btn.dataset.rating; const id = r.ids[r.idx]; if (!id) return;
    r.busy = true; overlayRoot.querySelectorAll('.rating-btn').forEach(b => { b.disabled = true; });
    try {
      await api.reviewCard(id, rating);
      r.results[rating] = (r.results[rating] || 0) + 1; r.answered += 1;
      if (rating === 'again' && (r.requeued[id] || 0) < 2) { r.requeued[id] = (r.requeued[id] || 0) + 1; r.ids.push(id); }
      r.idx += 1; r.shown = false; r.busy = false;
      if (r.idx >= r.ids.length) r.done = true;
      renderOverlay(false); focusReviewTarget();
    } catch (e) { r.busy = false; overlayRoot.querySelectorAll('.rating-btn').forEach(b => { b.disabled = false; }); toast(errText(e), 'error'); }
  },
  closeReview() {
    const wasOpen = !!UI.review;
    UI.review = null;
    if (UI.modal) { document.body.classList.add('modal-open'); renderOverlay(false); }
    else { overlayRoot.innerHTML = ''; document.body.classList.remove('modal-open'); }
    UI.review = null;
    if (wasOpen && UI.overlayOpener && UI.overlayOpener.isConnected && !UI.modal) { try { UI.overlayOpener.focus({ preventScroll: true }); } catch (e) {} }
  },
  reviewAgainMistakes() { UI.review = null; startReview({ mode: 'mistakes' }); },
  async toggleConfusing(btn) {
    const on = btn.dataset.set !== undefined ? btn.dataset.set === '1' : btn.dataset.confusing !== '1';
    try {
      await api.setCardConfusing(btn.dataset.cardId, on);
      await syncSnapshot();
      if (UI.review && overlayRoot.contains(btn)) {
        btn.dataset.confusing = on ? '1' : '0';
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        btn.textContent = on ? 'Not confusing now' : 'Still confusing';
      } else { toast(on ? 'Marked as still confusing. Find it in Review.' : 'Marked as clear.'); }
    } catch (e) { toast(errText(e), 'error'); }
  },
  async resolveReteach(btn) {
    try { await api.resolveReteach(btn.dataset.cardId, btn.dataset.done === '1'); await syncSnapshot(); toast('Re-teaching marked done. The card will still come back for review.'); }
    catch (e) { toast(errText(e), 'error'); }
  },
  openSummary(btn) { UI.summaryId = btn.dataset.sessionId; UI.summaryFrom = 'progress'; UI.view = 'summary'; closeAllOverlays(); renderApp(); },
  async exportPack(btn) { try { const res = await api.exportPack(btn.dataset.kind); if (!res.canceled) toast('Pack saved to ' + (res.path || 'your chosen folder') + '.'); } catch (e) { toast(errText(e), 'error'); } },
  async importPack(btn) {
    try {
      const res = await api.importPack();
      if (res.canceled) return;
      const s = res.summary || {};
      if (s.alreadyImported) { toast('This pack is already up to date. Nothing new to import.'); return; }
      const bits = [];
      if (s.assignments) bits.push(plural(s.assignments, 'assignment'));
      if (s.cards) bits.push(plural(s.cards, 'card'));
      if (s.submissions) bits.push(plural(s.submissions, 'submission'));
      if (s.sessions) bits.push(plural(s.sessions, 'session'));
      if (s.helpRequests) bits.push(plural(s.helpRequests, 'help note'));
      if (s.progress) bits.push(plural(s.progress, 'progress update'));
      if (s.weeklyChecks) bits.push(plural(s.weeklyChecks, 'weekly check'));
      if (s.returns) bits.push(plural(s.returns, 'returned marking'));
      if (s.lessons) bits.push(plural(s.lessons, 'lesson'));
      if (s.skipped) bits.push(plural(s.skipped, 'item') + ' skipped');
      toast('Imported ' + (bits.length ? bits.join(', ') : 'the pack') + '.');
    } catch (e) { toast(errText(e), 'error'); }
  },
  async unlockTeacher() { /* handled by form */ },
  async lockTeacher() { try { await api.lockTeacher(); toast('Teacher view locked.'); } catch (e) { toast(errText(e), 'error'); } },
  async selectTeacherAssignment(btn) { UI.teacherSelected = btn.dataset.taskId; UI.teacherStudent = null; renderApp(); },
  async selectTeacherStudent(btn) { UI.teacherStudent = btn.dataset.student; renderApp(); },
  async resolveHelp(btn) { try { await api.resolveHelp(btn.dataset.helpId); toast('Help note marked as read.'); } catch (e) { toast(errText(e), 'error'); } },
  async saveSubmissionFile(btn) { try { const res = await api.saveSubmissionFile(btn.dataset.submissionId); if (!res.canceled) toast('File saved.'); } catch (e) { toast(errText(e), 'error'); } },
  async openResource(btn) {
    const raw = rawTask(btn.dataset.taskId); const r = raw && raw.resources.find(x => x.id === btn.dataset.resourceId); if (!r) return;
    if (r.url) { try { await api.openExternal(r.url); } catch (e) { toast(errText(e), 'error'); } }
    else if (r.fileData) { try { const res = await api.saveResource(btn.dataset.taskId, r.id); if (!res.canceled) toast('Resource saved.'); } catch (e) { toast(errText(e), 'error'); } }
  },
  async openExternalLink(btn) {
    const url = btn && btn.dataset ? String(btn.dataset.url || '') : '';
    if (!url) return;
    try { await api.openExternal(url); } catch (e) { toast(errText(e), 'error'); }
  },
  async saveResource(btn) { try { const res = await api.saveResource(btn.dataset.taskId, btn.dataset.resourceId); if (!res.canceled) toast('Resource saved.'); } catch (e) { toast(errText(e), 'error'); } },
  openRules() { openModal({ type: 'rules' }); },
  openHowCards() { openModal({ type: 'howCards' }); },
  addStepRow() { stepRowDom(); },
  removeStepRow(btn) { const row = btn.closest('.step-edit-row'); if (row) row.remove(); syncEstimateField(); },
  removeEditResource(btn) {
    UI.taskEditResources = UI.taskEditResources.filter(r => r.id !== btn.dataset.resourceId);
    const row = btn.closest('.resource-row'); if (row) { const li = row.querySelector('[data-resource-row]'); if (li) li.closest('li').remove(); else row.remove(); }
  },
  removeResourceFile() { UI.resourceFile = null; const chip = document.getElementById('resource-file-chip'); if (chip) chip.innerHTML = ''; },
  removeWorkFile() { UI.workFile = { removed: true }; if (UI.modal && UI.modal.type === 'task') refreshOverlayPreserve(); },
  // lock actions
  async lockOpenHelp() {
    if (!S.snap || S.snap.flags.phase !== 'locked') return;
    if (S.snap.flags.requiresCode) openLockDialog('unlock'); else openLockDialog('help');
  },
  closeLockDialog,
  lockOpenUnlock() { UI.lockDialog = 'unlock'; UI.lockDialogError = ''; updateLockDialog(true); },
  async cancelEarlyExit() { try { await api.cancelEarlyExit(); await syncSnapshot(); } catch (e) { toast(errText(e), 'error'); } },
  async openAllowedApp(btn) {
    try { const res = await api.openAllowedApp(btn.dataset.bundleId); if (res && res.ok === false) toast(res.error || 'That app could not be opened.', 'error'); }
    catch (e) { toast(errText(e), 'error'); }
  },
  lockOpenWeb() {
    if (S.snap.flags.requiresCode) return;
    UI.studyWeb = { open: true, url: '', status: 'idle', message: '' };
    if (!document.getElementById('lock-dialog-root')) {}
    renderLock();
    const input = document.getElementById('study-web-url'); if (input) input.focus();
  },
  studyWebClose() { UI.studyWeb = { open: false, url: '', status: 'idle', message: '' }; try { api.clearWarning(); } catch (e) {} renderLock(); },
  studyWebGo(btn) { goStudyWeb(btn.dataset.url || ''); },
  focusStudyWebInput() { UI.studyWeb = { open: true, url: '', status: 'idle', message: '' }; renderLock(); const input = document.getElementById('study-web-url'); if (input) input.focus(); }
};

/* ---------- form handlers ---------- */
const forms = {
  richFaded(form) {
    const payload = S.snap && S.snap.activeLesson;
    if (!payload || !payload.lesson) return;
    const step = (payload.lesson.steps || [])[Number(form.dataset.stepIndex)] || {};
    const faded = step.faded || {};
    const raw = formVal(form, 'faded').trim();
    clearFormError(form);
    if (!raw) { setFormError(form, 'Type the last step first.'); return; }
    const T = window.OnTaskTeaching;
    if (!T || !T.checkFaded) { setFormError(form, 'The faded example checker is not ready.'); return; }
    const res = T.checkFaded(faded, raw);
    const cs = !!(payload.lesson && (payload.lesson.csCourse || payload.lesson.dtCourse));
    const rh = v => cs ? csHtml(v) : mathHtml(v);
    const box = form.querySelector('.rich-faded-result');
    if (box) {
      box.hidden = false;
      box.className = 'rich-faded-result ' + (res.ok ? 'is-ok' : 'is-retry');
      box.innerHTML = '<p class="eyebrow">' + icon(res.ok ? 'check' : 'rotate', 14) + ' ' + (res.ok ? 'Faded example complete' : 'Not yet') + '</p><p>' + esc(res.summary) + '</p>' +
        (res.ok ? (res.why ? '<p class="form-hint">' + rh(res.why) + '</p>' : '') : '<p class="form-hint">' + rh(res.hint || faded.hint || '') + '</p>');
    }
  },
  richTeachBack(form) {
    const payload = S.snap && S.snap.activeLesson;
    if (!payload || !payload.lesson) return;
    const raw = formVal(form, 'teachBack').trim();
    clearFormError(form);
    if (!raw) { setFormError(form, 'Write a sentence or two first.'); return; }
    const T = window.OnTaskTeaching;
    if (!T || !T.checkTeachBack) { setFormError(form, 'The teach-back checker is not ready.'); return; }
    const res = T.checkTeachBack(payload.lesson, raw);
    const cs = !!(payload.lesson && (payload.lesson.csCourse || payload.lesson.dtCourse));
    const rh = v => cs ? csHtml(v) : mathHtml(v);
    const wrap = form.closest('[data-rich-teachback]') || form.parentNode;
    const box = wrap ? wrap.querySelector('.rich-teachback-result') : null;
    if (box) {
      box.hidden = false;
      box.className = 'rich-teachback-result ' + (res.ok ? 'is-ok' : 'is-retry');
      box.innerHTML = '<p class="eyebrow">' + icon(res.ok ? 'check' : 'rotate', 14) + ' ' + (res.ok ? 'Teach-back complete' : 'Keep going') + '</p><p>' + esc(res.summary) + '</p>' +
        (res.pointsHit && res.pointsHit.length ? '<ul class="rich-tb-points">' + res.pointsHit.map(x => '<li class="is-hit">' + icon('check', 13) + '<span>' + rh(x) + '</span></li>').join('') + (res.pointsMissed || []).map(x => '<li class="is-miss"><span class="ll-point-dot" aria-hidden="true"></span><span>' + rh(x) + '</span></li>').join('') + '</ul>' : '') +
        (!res.ok && res.hint ? '<p class="form-hint">' + rh(res.hint) + '</p>' : '');
    }
  },
  async onboard(form) {
    const o = UI.onboard; o.fields = { studentName: formVal(form, 'studentName'), className: formVal(form, 'className'), teacherName: formVal(form, 'teacherName') };
    const code = formVal(form, 'codeConfirm');
    clearFormError(form);
    if (!o.fields.studentName.trim()) { setFormError(form, 'Add your name first.'); return; }
    if (!o.fields.className.trim()) { setFormError(form, 'Add your class first.'); return; }
    if (!code.trim()) { setFormError(form, 'Type the code from your paper.'); return; }
    const btn = form.querySelector('button[type="submit"]'); busyButton(btn, true, 'Saving…');
    try { await api.completeSetup({ codeConfirm: code, studentName: o.fields.studentName, className: o.fields.className, teacherName: o.fields.teacherName }); await syncSnapshot(); }
    catch (e) { busyButton(btn, false); setFormError(form, errText(e)); const inp = document.getElementById('ob-code'); if (inp) inp.focus(); }
  },
  async unlockTeacher(form) {
    const code = formVal(form, 'code'); clearFormError(form);
    if (!code.trim()) { setFormError(form, 'Type the unlock code first.'); return; }
    const btn = form.querySelector('button[type="submit"]'); busyButton(btn, true);
    try { const res = await api.unlockTeacher(code); if (!res.ok) { busyButton(btn, false); setFormError(form, 'That code is not correct. Check the paper code.'); const inp = document.getElementById('teacher-code'); if (inp) { inp.focus(); inp.select(); } return; } await syncSnapshot(); }
    catch (e) { busyButton(btn, false); setFormError(form, errText(e)); }
  },
  async addSite(form) {
    clearFormError(form); const site = formVal(form, 'site'); if (!site.trim()) { setFormError(form, 'Type a website first, for example youtube.com.'); return; }
    try { await api.addBlockedSite(site); toast('Site blocked in Study web.'); }
    catch (e) { setFormError(form, errText(e)); }
  },
  async sessionSetup(form) {
    const m = UI.modal; if (!m) return; clearFormError(form);
    const preset = form.querySelector('input[name="durationPreset"]:checked'); let minutes = preset ? preset.value : '25';
    if (minutes === 'custom') minutes = Number(formVal(form, 'customMinutes'));
    minutes = Math.round(Number(minutes));
    if (!Number.isFinite(minutes) || minutes < 1 || minutes > 180) { setFormError(form, 'Choose a length from 1 to 180 minutes.'); return; }
    const stepSel = form.querySelector('[name="stepId"]');
    const stepId = stepSel ? stepSel.value || null : m.stepId || null;
    const strictBox = form.querySelector('input[name="strict"]');
    const strict = !!S.snap.data.settings.strictMode || !!(strictBox && strictBox.checked);
    const warmBox = form.querySelector('input[name="warmup"]');
    const warmupIds = warmBox && warmBox.checked ? (S.snap.derived.mistakes || []).map(c => c.id) : [];
    const btn = form.querySelector('button[type="submit"]'); busyButton(btn, true, 'Starting…');
    try {
      // close the dialog first: the state event switches the whole window to the lock view
      UI.modal = null; UI.workFile = null; UI.taskTab = 'learn'; overlayRoot.innerHTML = ''; document.body.classList.remove('modal-open');
      const res = await api.startSession({ assignmentId: m.taskId, stepId: stepId, plannedMin: minutes, strict: strict, warmupCardIds: warmupIds });
      await syncSnapshot();
      if (res && res.warmupCardIds && res.warmupCardIds.length) startReview({ mode: 'warmup', ids: res.warmupCardIds });
    } catch (e) { busyButton(btn, false); await syncSnapshot(); toast(errText(e), 'error'); }
  },
  async taskEdit(form) {
    const m = UI.modal; if (!m || m.type !== 'taskEdit') return; clearFormError(form);
    const existing = m.taskId ? rawTask(m.taskId) : null;
    const steps = [];
    form.querySelectorAll('#steps-editor .step-edit-row').forEach(row => {
      const titleInput = row.querySelector('input[name="stepTitle"]'); const estInput = row.querySelector('input[name="stepEstimate"]');
      const title = titleInput ? titleInput.value.trim() : '';
      if (!title) return;
      steps.push({ id: row.dataset.stepId || undefined, title: title, estimateMin: Math.max(1, Number(estInput && estInput.value) || 10) });
    });
    const faded = [];
    form.querySelectorAll('.faded-edit-row').forEach(row => {
      const prompt = (row.querySelector('input[name="fadedPrompt"]') || {}).value || '';
      const hint = (row.querySelector('input[name="fadedHint"]') || {}).value || '';
      if (prompt.trim()) faded.push({ prompt: prompt.trim(), hint: hint.trim() });
    });
    const learn = { explanation: formVal(form, 'explanation'), workedExample: formVal(form, 'workedExample'), practice: formVal(form, 'practice'), faded: faded };
    let input;
    if (m.mode === 'learning') {
      input = { id: m.taskId, learn: learn, steps: steps };
      if (!steps.length) { const est = Number(formVal(form, 'estimateMin')); if (Number.isFinite(est) && est > 0) input.estimateMin = est; }
    } else {
      let resources = UI.taskEditResources.slice();
      const resTitle = (form.querySelector('#res-title') || {}).value || ''; const resUrl = (form.querySelector('#res-url') || {}).value || '';
      if (resUrl.trim()) {
        const u = normalizeWebUrl(resUrl); if (!u) { setFormError(form, 'That link does not look right. Use a full web address, for example https://www.bbc.co.uk/bitesize.'); return; }
        resources.push({ title: resTitle.trim() || hostOfUrl(u), url: u });
      }
      if (UI.resourceFile && UI.resourceFile.data) resources.push({ title: resTitle.trim() || UI.resourceFile.name, fileName: UI.resourceFile.name, fileType: UI.resourceFile.type, fileSize: UI.resourceFile.size, fileData: UI.resourceFile.data });
      const dueVal = formVal(form, 'dueAt');
      input = {
        id: m.taskId || undefined, title: formVal(form, 'title'), subject: formVal(form, 'subject'), dueAt: dueVal ? new Date(dueVal).getTime() : null,
        priority: formVal(form, 'priority') || 'normal', instructions: formVal(form, 'instructions'), steps: steps, estimateMin: Number(formVal(form, 'estimateMin')) || 25,
        resources: resources, learn: learn
      };
      if (!input.title.trim()) { setFormError(form, 'Add a title first.'); focusField(form, '#te-title'); return; }
      if (m.forTeacher && !existing) input.source = 'teacher';
    }
    const btn = form.querySelector('button[type="submit"]'); busyButton(btn, true, 'Saving…');
    try {
      const res = await api.saveAssignment(input, !!m.forTeacher && !!(S.snap.flags.teacherUnlocked));
      UI.taskEditResources = []; UI.resourceFile = null;
      if (!existing && m.forTeacher) { UI.teacherSelected = res.id; UI.teacherStudent = null; }
      await syncSnapshot();
      const ret = m.returnToTask;
      if (ret && taskById(ret.taskId)) openTask(ret.taskId, ret.tab, ret.teacherMode);
      else if (!existing && m.forTeacher) openTask(res.id, 'recall', true);
      else closeModal();
      toast(!existing ? (m.forTeacher ? 'Assignment created. Add flashcards in the Recall tab.' : 'Task added.') : 'Saved.');
    } catch (e) { busyButton(btn, false); setFormError(form, errText(e)); }
  },
  async cardEdit(form) {
    const m = UI.modal; if (!m || m.type !== 'cardEdit') return; clearFormError(form);
    const front = formVal(form, 'front').trim(), back = formVal(form, 'back').trim(), reason = formVal(form, 'reason').trim();
    if (!front) { setFormError(form, 'Add a question for the front of the card.'); focusField(form, '#card-front'); return; }
    if (!back) { setFormError(form, 'Add the answer for the back of the card.'); focusField(form, '#card-back'); return; }
    const btn = form.querySelector('button[type="submit"]'); busyButton(btn, true, 'Saving…');
    try {
      await api.addCard({ id: m.cardId || undefined, assignmentId: m.assignmentId, front: front, back: back, reason: reason }, !!m.teacherMode && !!(S.snap.flags && S.snap.flags.teacherUnlocked));
      await syncSnapshot();
      const ret = m.returnToTask; UI.modal = null;
      if (ret && taskById(ret.taskId)) openTask(ret.taskId, ret.tab, ret.teacherMode); else closeModal();
      toast(m.cardId ? 'Flashcard saved.' : 'Flashcard added.');
    } catch (e) { busyButton(btn, false); setFormError(form, errText(e)); }
  },
  async submitWork(form) {
    const m = UI.modal; if (!m || m.type !== 'task') return; clearFormError(form);
    const taskId = form.dataset.taskId; const t = taskById(taskId); const sub = t && t.submissionId ? submissionById(t.submissionId) : null;
    const text = formVal(form, 'text');
    const file = UI.workFile;
    let payload = { assignmentId: taskId, text: text };
    if (file && file.data) { payload.fileName = file.name; payload.fileType = file.type; payload.fileSize = file.size; payload.fileData = file.data; }
    else if (sub && sub.fileData && !(file && file.removed)) { payload.fileName = sub.fileName; payload.fileType = sub.fileType; payload.fileSize = sub.fileSize; payload.fileData = sub.fileData; }
    if (!text.trim() && !payload.fileData) { setFormError(form, 'Add an answer or a file first.'); return; }
    const btn = form.querySelector('button[type="submit"]'); busyButton(btn, true, 'Sending…');
    try {
      await api.submitWork(payload);
      delete UI.workDraft[taskId]; UI.workFile = null; persistDrafts();
      await syncSnapshot();
      toast('Work submitted with your focus and recall notes.');
      const ta = document.getElementById('work-text'); if (ta) ta.blur();
    } catch (e) { busyButton(btn, false); setFormError(form, errText(e)); }
  },
  async mark(form) {
    clearFormError(form);
    const markEl = form.querySelector('input[name="mark"]:checked');
    const feedback = formVal(form, 'feedback').trim(), nextStep = formVal(form, 'nextStep').trim();
    if (!markEl) { setFormError(form, 'Choose Done or Needs another look.'); return; }
    if (!feedback) { setFormError(form, 'Add one short line of feedback.'); return; }
    if (!nextStep) { setFormError(form, 'Add one next step.'); return; }
    const revVal = formVal(form, 'nextRevisionAt');
    const btn = form.querySelector('button[type="submit"]'); busyButton(btn, true, 'Saving…');
    try {
      await api.markSubmission({ submissionId: form.dataset.submissionId, mark: markEl.value, feedback: feedback, nextStep: nextStep, nextRevisionAt: revVal ? new Date(revVal).getTime() : null });
      await syncSnapshot();
      toast('Marking saved. The student view updates now, and the next class pack carries it.');
    } catch (e) { busyButton(btn, false); setFormError(form, errText(e)); }
  },
  async rules(form) {
    clearFormError(form);
    const code = formVal(form, 'code'); if (!code.trim()) { setFormError(form, 'Type the unlock code to save focus rules.'); return; }
    const allowedIds = Array.from(form.querySelectorAll('input[name="allowedApp"]:checked')).map(x => x.value);
    const blockedIds = Array.from(form.querySelectorAll('input[name="blockedApp"]:checked')).map(x => x.value).filter(id => !allowedIds.includes(id));
    const cat = window.OnTaskCatalog || [];
    const toApp = id => { const c = cat.find(a => a.bundleId === id); return { bundleId: id, name: c ? c.name : id }; };
    const sites = formVal(form, 'blockedSites').split(/[\s,]+/).map(s => s.trim()).filter(Boolean);
    const strictMode = !!form.querySelector('input[name="strictMode"]').checked;
    const wait = Number(formVal(form, 'strictWaitSeconds')) || 60;
    const btn = form.querySelector('button[type="submit"]'); busyButton(btn, true, 'Checking code…');
    try {
      await api.applyRestrictions({ allowedApps: allowedIds.map(toApp), blockedApps: blockedIds.map(toApp), blockedSites: sites, strictMode: strictMode, strictWaitSeconds: wait }, code);
      await syncSnapshot(); closeModal(); toast('Focus rules saved.');
    } catch (e) { busyButton(btn, false); setFormError(form, errText(e)); const inp = document.getElementById('rules-code'); if (inp) { inp.focus(); inp.select(); } }
  },
  async helpNote(form) {
    clearFormError(form); const text = formVal(form, 'text').trim(); if (!text) { setFormError(form, 'Write one line about what you need help with.'); return; }
    const btn = form.querySelector('button[type="submit"]'); busyButton(btn, true, 'Saving…');
    try { await api.addHelpRequest({ text: text }); UI.helpSaved = true; UI.lockDialogError = ''; updateLockDialog(true); }
    catch (e) { busyButton(btn, false); UI.lockDialogError = errText(e); updateLockDialog(false); }
  },
  async unlockSession(form) {
    UI.lockDialogError = ''; const code = formVal(form, 'code'); if (!code.trim()) { UI.lockDialogError = 'Type the unlock code first.'; updateLockDialog(true); return; }
    const btn = form.querySelector('button[type="submit"]'); busyButton(btn, true, 'Checking…');
    try {
      const res = await api.verifyUnlockCode(code);
      if (!res.ok) { UI.lockDialogError = 'That code is not correct. Check the paper code.'; updateLockDialog(true); const inp = document.getElementById('unlock-code'); if (inp) { inp.focus(); inp.select(); } return; }
      closeLockDialog(); await syncSnapshot();
    } catch (e) { UI.lockDialogError = errText(e); updateLockDialog(true); }
  },
  async recall(form) {
    clearFormError(form); const recallNote = formVal(form, 'recallNote').trim(); const teachBack = formVal(form, 'teachBack').trim();
    if (!recallNote) { setFormError(form, 'Write one thing you remember first. One line is enough.'); const ta = document.getElementById('recall-note'); if (ta) ta.focus(); return; }
    if (!teachBack) { setFormError(form, 'Explain it back in your own words first. One or two lines is enough.'); const tb = document.getElementById('teach-back'); if (tb) tb.focus(); return; }
    const btn = form.querySelector('button[type="submit"]'); busyButton(btn, true, 'Saving…');
    try {
      const res = await api.finishSession({ recallNote: recallNote, teachBack: teachBack });
      UI.view = 'summary'; UI.summaryId = res.sessionId; UI.summaryFrom = 'focus'; UI.lastViewKey = '';
      await syncSnapshot();
    } catch (e) { busyButton(btn, false); setFormError(form, errText(e)); }
  },
  async weeklyCheck(form) {
    clearFormError(form);
    const note = formVal(form, 'note').trim();
    const weekStart = S.snap.derived.weekly.weekStart;
    const btn = form.querySelector('button[type="submit"]'); busyButton(btn, true, 'Saving…');
    try { await api.saveWeeklyCheck(weekStart, note); await syncSnapshot(); toast('Weekly check saved.'); }
    catch (e) { busyButton(btn, false); setFormError(form, errText(e)); }
  },
  async startLesson(form) {
    clearFormError(form);
    const topic = formVal(form, 'topic').trim();
    if (!topic) { UI.lessonError = 'Type a topic first, for example “GCSE chemistry moles” or “fractions”.'; setFormError(form, UI.lessonError); focusField(form, '#lesson-topic'); return; }
    UI.lessonError = '';
    UI.lessonQuery = topic;
    const btn = form.querySelector('button[type="submit"]');
    await startLessonNow({ topic: topic, level: UI.lessonLevel }, btn);
  },
  async lessonAsk(form) {
    clearFormError(form);
    const payload = S.snap.activeLesson;
    if (!payload || !payload.lesson || !payload.view) { setFormError(form, 'The lesson is not ready yet. Try again.'); return; }
    const input = form.querySelector('#lesson-ask');
    const query = formVal(form, 'query').trim();
    if (!query) { setFormError(form, 'Type a question first, for example “What does this mean?”'); if (input) input.focus(); return; }
    const view = payload.view, session = payload.session || {};
    const T = window.OnTaskAskTutor;
    let result;
    if (T && T.ask) result = T.ask(query, payload.lesson, { stage: view.stage, stepIndex: session.stepIndex, tries: view.tries || 0 });
    else result = { ok: false, canAnswer: false, kind: 'unsupported', title: 'Ask tutor is not available', answer: 'The offline Ask tutor did not load. Ask Freebuff (it stays allowed during the lesson) or re-read the current step.', example: '', source: 'none', suggestions: [{ type: 'freebuff', label: 'Ask Freebuff — it stays open during the lesson' }] };
    UI.lessonAsk = { key: lessonAskKey(payload), query: query, result: result };
    UI.lessonAskDraft = query;
    const box = document.getElementById('ll-ask-result');
    if (box) box.innerHTML = lessonAskResultHtml(result);
    if (input) input.value = query;
  },
  async whiteboardMark(form) {
    clearFormError(form);
    const wb = UI.whiteboard; if (!wb || !wb.open) return;
    const text = formVal(form, 'answer');
    if (!String(text).trim()) { setFormError(form, 'Type or fix the answer text first. OnTask will not guess a mark from ink.'); return; }
    wb.typed = String(text);
    const raw = wb.ocr && wb.ocr.status === 'done' ? String(wb.ocr.text || '') : '';
    const recognition = raw.trim() ? {
      rawText: raw, engine: wb.ocr.engine || '', confidence: wb.ocr.confidence || 0, ms: wb.ocr.ms || 0,
      edited: String(text).trim() !== raw.trim()
    } : null;
    const btn = form.querySelector('button[type="submit"]');
    if (btn) busyButton(btn, true, 'Marking…');
    try {
      const ink = wb.ink && wb.ink.image ? { image: wb.ink.image, strokes: wb.ink.strokes, width: wb.ink.width, height: wb.ink.height } : null;
      const res = await api.markWhiteboard({ answerText: String(text), ink: ink, recognition: recognition });
      if (!res || !res.ok || !res.marked) { if (btn) busyButton(btn, false); setFormError(form, (res && (res.gap || res.error)) || 'Could not mark that answer.'); return; }
      wb.result = res;
      await syncSnapshot();
    } catch (e) { if (btn) busyButton(btn, false); setFormError(form, errText(e)); }
  },
  async plannerTimetable(form) {
    clearFormError(form);
    const P = window.OnTaskPlanner; if (!P) return;
    const wk = formVal(form, 'week') === 'B' ? 'B' : 'A';
    const cur = (S.snap.data.planner && S.snap.data.planner.timetable) || P.DEFAULT_TIMETABLE;
    const tt = P.cloneTimetable(cur);
    ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].forEach(day => {
      if (!tt[wk] || !tt[wk][day]) tt[wk][day] = {};
      P.SLOT_TIMES.forEach(t => {
        const el = form.elements[wk + '_' + day + '_' + t.key];
        const raw = el ? String(el.value || '').trim() : '';
        const old = tt[wk][day][t.key] || null;
        if (!raw) tt[wk][day][t.key] = null;
        else tt[wk][day][t.key] = { code: raw, subject: plannerCodeSubject(raw), room: old && String(old.code || '').toLowerCase() === raw.toLowerCase() ? (old.room || '') : '' };
      });
    });
    const btn = form.querySelector('button[type="submit"]');
    if (btn) busyButton(btn, true, 'Saving…');
    try {
      await api.savePlannerTimetable(tt);
      await syncSnapshot();
      toast('Timetable saved. The plan moved around your school lessons.');
    } catch (e) { if (btn) busyButton(btn, false); setFormError(form, errText(e)); }
  },
  async groqSettings(form) {
    clearFormError(form);
    const enabled = !!(form.elements && form.elements.enabled && form.elements.enabled.checked);
    const key = formVal(form, 'groqApiKey').trim();
    const btn = form.querySelector('button[type="submit"]');
    if (btn) busyButton(btn, true, 'Saving…');
    try {
      const patch = { groqAi: enabled };
      if (key) patch.groqApiKey = key;
      await api.saveGroqConfig(patch);
      UI.groqTest = enabled ? 'Groq AI marking settings saved.' : 'Groq AI marking is off.';
      await syncSnapshot();
      toast('Groq settings saved.');
    } catch (e) { if (btn) busyButton(btn, false); setFormError(form, errText(e)); }
  },
  async localReaderSettings(form) {
    clearFormError(form);
    const enabledBox = form.elements ? form.elements.enabled : null;
    const enabled = !!(enabledBox && enabledBox.checked);
    const model = formVal(form, 'localModel');
    const btn = form.querySelector('button[type="submit"]');
    if (btn) busyButton(btn, true, 'Saving…');
    try {
      await api.saveLocalReaderConfig({ localRead: enabled, localModel: model });
      UI.localReaderTest = enabled ? 'Local reader and marker settings saved. OnTask checked this Mac for Ollama, llama.cpp and the model.' : 'Local AI reading and marking is off. OnTask uses the existing offline reader and built-in rules.';
      await syncSnapshot();
      toast('Local reader settings saved.');
    } catch (e) { if (btn) busyButton(btn, false); setFormError(form, errText(e)); }
  },
  async aiSettings(form) {
    clearFormError(form);
    const provider = formVal(form, 'provider');
    const baseUrl = formVal(form, 'baseUrl').trim();
    const model = formVal(form, 'model').trim();
    const visionModel = formVal(form, 'visionModel').trim();
    const apiKey = formVal(form, 'apiKey').trim();
    const st = S.snap.aiStatus || {};
    if (provider && provider !== 'ollama' && !model) { setFormError(form, 'Add a model name, for example gpt-4o-mini, claude-sonnet-4-5 or qwen2.5vl:3b.'); return; }
    if (provider === 'compatible' && !baseUrl) { setFormError(form, 'Add the OpenAI-compatible base URL, for example https://openrouter.ai/api/v1.'); return; }
    if ((provider === 'openai' || provider === 'anthropic') && !apiKey && !st.hasKey) { setFormError(form, 'Add your ' + (provider === 'openai' ? 'OpenAI' : 'Anthropic') + ' API key, or choose Ollama (local model) to use a free local model.'); return; }
    const patch = { provider: provider, baseUrl: baseUrl, model: model, visionModel: visionModel };
    if (apiKey) patch.apiKey = apiKey;
    const btn = form.querySelector('button[type="submit"]');
    if (btn) busyButton(btn, true, 'Saving…');
    try {
      await api.saveAiConfig(patch);
      UI.aiTest = 'AI settings saved.';
      await syncSnapshot();
      toast('AI settings saved.');
    } catch (e) { if (btn) busyButton(btn, false); setFormError(form, errText(e)); }
  },
  async lessonAnswer(form) {
    clearFormError(form);
    const payload = S.snap.activeLesson;
    if (!payload || !payload.view) { toast('The lesson is not ready yet. Try again.', 'error'); return; }
    const view = payload.view, session = payload.session || {};
    const isFinal = view.stage === 'final';
    const q = isFinal ? payload.lesson.finalCheck : (((payload.lesson.steps || [])[session.stepIndex] || {}).question || null);
    if (!q) { toast('That question was not found. Try again.', 'error'); return; }
    const answer = formVal(form, 'answer');
    if (!String(answer).trim()) { setFormError(form, q.type === 'choice' ? 'Choose an answer first.' : q.type === 'written' ? 'Write an answer first.' : 'Type an answer first.'); return; }
    const btn = form.querySelector('button[type="submit"]');
    if (btn) busyButton(btn, true, 'Checking…');
    try {
      await api.submitLessonAnswer(String(answer));
      await syncSnapshot();
    } catch (e) {
      if (btn) busyButton(btn, false);
      setFormError(form, errText(e));
    }
  },
  async mockAnswer(form) {
    clearFormError(form);
    const payload = S.snap.activeLesson;
    if (!payload || !(payload.mock || (payload.view && payload.view.kind === 'mock'))) { setFormError(form, 'The mock paper is not ready yet. Try again.'); return; }
    const radios = form.querySelectorAll('input[type="radio"][name="answer"]');
    let answer = '';
    if (radios.length) {
      const checked = form.querySelector('input[name="answer"]:checked');
      if (!checked) { setFormError(form, 'Choose an answer first.'); return; }
      answer = checked.value;
    } else {
      answer = formVal(form, 'answer');
      if (!String(answer).trim()) { setFormError(form, payload.view.current && payload.view.current.kind === 'written' ? 'Write your working and answer first.' : 'Type an answer first.'); return; }
    }
    const btn = form.querySelector('button[type="submit"]');
    if (btn) busyButton(btn, true, 'Marking…');
    try { await api.submitMockAnswer(String(answer)); await syncSnapshot(); }
    catch (e) { if (btn) busyButton(btn, false); setFormError(form, errText(e)); }
  },
  async lessonEdit(form) {
    clearFormError(form);
    const m = UI.modal; if (!m || m.type !== 'lessonEdit') return;
    const title = formVal(form, 'title').trim();
    if (!title) { setFormError(form, 'Add a title for the lesson.'); focusField(form, '#le-title'); return; }
    const L = window.OnTaskLesson;
    const parseQuestion = (label, type, data, minPoints, prompt, why, reteach) => {
      if (!prompt.trim()) throw new Error('Add a question prompt for ' + label + '.');
      const lines = splitEditorLines(data);
      const q = { type: type, prompt: prompt.trim(), why: why.trim() || 'That matches the answer worked out in the lesson.', reteach: reteach.trim() || 'Let us try that a different way. Go back to the worked example and take it one step at a time.' };
      if (type === 'numeric') {
        const n = L.parseNumber(lines[0] || '');
        if (n == null) throw new Error(label + ': add the correct number on line 1 of the answer key.');
        q.answer = n;
        const tol = lines[1] != null && lines[1] !== '' ? L.parseNumber(lines[1]) : 0;
        if (tol != null && tol > 0) q.tolerance = tol;
      } else if (type === 'choice') {
        if (lines.length < 2) throw new Error(label + ': add at least two choices, one per line, with * before the correct one.');
        let correct = -1; const opts = [];
        lines.forEach(line => { const isC = /^\*\s*/.test(line); const text = line.replace(/^\*\s*/, '').trim(); if (isC && correct < 0) correct = opts.length; if (text) opts.push(text); });
        if (opts.length < 2) throw new Error(label + ': add at least two choices.');
        if (correct < 0) throw new Error(label + ': put * before the correct choice.');
        q.options = opts; q.answer = correct;
      } else if (type === 'written') {
        const kp = [];
        lines.forEach(line => {
          const bits = line.split('|').map(x => x.trim()).filter(Boolean);
          if (bits.length >= 2) kp.push({ label: bits[0], any: bits.slice(1) });
          else if (bits.length === 1) kp.push({ label: bits[0], any: [bits[0].toLowerCase()] });
        });
        if (!kp.length) throw new Error(label + ': add at least one mark-scheme point as “Point | keyword | synonym”.');
        q.keyPoints = kp;
        const mp = Math.round(Number(minPoints) || 0);
        if (mp > 0) q.minPoints = mp;
      } else {
        if (!lines.length) throw new Error(label + ': add at least one accepted answer, one per line.');
        q.type = 'typed'; q.accept = lines;
      }
      return q;
    };
    try {
      const steps = [];
      let i = 0;
      while (form.querySelector('[name="stepTitle' + i + '"]')) {
        const stTitle = formVal(form, 'stepTitle' + i).trim();
        const teach = formVal(form, 'stepTeach' + i).trim();
        const example = formVal(form, 'stepExample' + i).trim();
        const prompt = formVal(form, 'stepPrompt' + i).trim();
        const data = formVal(form, 'stepData' + i);
        const type = formVal(form, 'stepType' + i) || 'typed';
        if (!stTitle && !teach && !example && !prompt && !data.trim()) { i += 1; continue; }
        const label = 'Step ' + (steps.length + 1);
        if (!teach) throw new Error(label + ': add teaching text so the lesson actually teaches.');
        if (!prompt) throw new Error(label + ': add a question prompt.');
        steps.push({ title: stTitle || ('Step ' + (steps.length + 1)), teach: teach, example: example, question: parseQuestion(label, type, data, formVal(form, 'stepMinPoints' + i), prompt, formVal(form, 'stepWhy' + i), formVal(form, 'stepReteach' + i)) });
        i += 1;
      }
      if (!steps.length) throw new Error('Add at least one complete step with teaching text, a question and an answer key.');
      const finalPrompt = formVal(form, 'finalPrompt').trim();
      if (!finalPrompt) throw new Error('Add a final check prompt.');
      const finalCheck = parseQuestion('Final check', formVal(form, 'finalType') || 'typed', formVal(form, 'finalData'), formVal(form, 'finalMinPoints'), finalPrompt, formVal(form, 'finalWhy'), formVal(form, 'finalReteach'));
      const input = {
        id: m.lessonId || undefined, title: title, subject: formVal(form, 'subject').trim() || 'General', level: formVal(form, 'level') || 'GCSE',
        keywords: formVal(form, 'keywords'), summary: formVal(form, 'summary').trim(), estimatedMin: Number(formVal(form, 'estimatedMin')) || 12,
        recap: { points: splitEditorLines(formVal(form, 'recapPoints')) }, steps: steps, finalCheck: finalCheck
      };
      const btn = form.querySelector('button[type="submit"]'); busyButton(btn, true, 'Saving…');
      try {
        await api.saveLesson(input);
        await syncSnapshot();
        closeModal();
        toast(m.lessonId ? 'Class lesson saved.' : 'Class lesson added. It is in Lessons and class packs.');
      } catch (e) { busyButton(btn, false); setFormError(form, errText(e)); }
    } catch (e) { setFormError(form, errText(e)); }
  },
  async studyWeb(form) {
    const errEl = document.getElementById('studyweb-error-global'); if (errEl) errEl.hidden = true;
    await goStudyWeb(formVal(form, 'url'));
  }
};
function splitEditorLines(v) { return String(v == null ? '' : v).split(/\r?\n/).map(x => x.trim()).filter(Boolean); }
function closeAllOverlays() {
  UI.modal = null; UI.review = null; UI.rulesDraft = null; UI.workFile = null;
  if (overlayRoot) overlayRoot.innerHTML = '';
  document.body.classList.remove('modal-open');
}

/* ---------- changes and inputs ---------- */
const changes = {
  languageSetting(el) {
    const lang = (window.OnTaskI18n && window.OnTaskI18n.normalise(el.value)) || 'en';
    try { localStorage.setItem('ontask:language', lang); } catch (e) {}
    applyLanguageDir();
    if (typeof renderApp === 'function') renderApp();
  },
  listeningCheck(el) {
    const qid = el.dataset.qid || '';
    const idx = Number(el.dataset.idx);
    const st = (UI.listening && UI.listening.id === qid) ? UI.listening : { id: qid, started: false, checks: {} };
    st.checks = st.checks || {};
    st.checks[idx] = !!el.checked;
    UI.listening = st;
    if (lockRoot.querySelector('.lesson-lock')) renderLock();
  },
  lessonSubject(input) { UI.lessonSubject = input.value || 'all'; renderApp(); },
  async workFile(input) {
    const file = input.files && input.files[0]; if (!file) return;
    const form = input.closest('form'); clearFormError(form);
    if (file.size > 20 * 1024 * 1024) { setFormError(form, 'That file is larger than 20 MB. Choose a smaller file.'); input.value = ''; return; }
    try { const data = await readFileBase64(file); UI.workFile = { name: file.name, type: file.type, size: file.size, data: data }; refreshOverlayPreserve('work-file'); }
    catch (e) { setFormError(form, 'That file could not be read. Try another file.'); }
  },
  async resourceFile(input) {
    const file = input.files && input.files[0]; if (!file) return;
    const form = input.closest('form'); clearFormError(form);
    if (file.size > 20 * 1024 * 1024) { setFormError(form, 'That file is larger than 20 MB. Choose a smaller file.'); input.value = ''; return; }
    try {
      const data = await readFileBase64(file); UI.resourceFile = { name: file.name, type: file.type, size: file.size, data: data };
      const chip = document.getElementById('resource-file-chip');
      if (chip) chip.innerHTML = '<div class="file-chip">' + icon('file', 17) + '<div><strong>' + esc(file.name) + '</strong><small>' + esc(fmtFileSize(file.size)) + ' · new file</small></div><button type="button" class="btn btn-quiet btn-sm" data-action="removeResourceFile">Remove</button></div>';
    } catch (e) { setFormError(form, 'That file could not be read. Try another file.'); }
  }
};
function readFileBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('read failed'));
    reader.onload = () => { const s = String(reader.result || ''); const i = s.indexOf(','); resolve(i >= 0 ? s.slice(i + 1) : ''); };
    reader.readAsDataURL(file);
  });
}
const inputs = {
  lessonTopic(el) {
    UI.lessonQuery = el.value;
    const box = document.getElementById('lesson-search-results');
    if (box) box.innerHTML = lessonSearchHtml(el.value, UI.lessonLevel);
  },
  lessonAskDraft(el) { UI.lessonAskDraft = el.value; },
  whiteboardTyped(el) { if (UI.whiteboard) { UI.whiteboard.typed = el.value; UI.whiteboard.ocrEdited = !!(UI.whiteboard.ocr && UI.whiteboard.ocr.status === 'done' && String(el.value).trim() !== String(UI.whiteboard.ocr.text || '').trim()); } updateMathPreview(el); },
  mathAnswer(el) { updateMathPreview(el); },
  workText(el) { const id = el.dataset.taskId; if (!id) return; UI.workDraft[id] = el.value; persistDrafts(); },
  customMinutes(el) { const radio = el.closest('.duration-custom') && el.closest('.duration-custom').querySelector('input[type="radio"]'); if (radio) radio.checked = true; },
  duePreview(el) {
    const hint = document.getElementById('due-preview'); if (!hint) return;
    if (!el.value) { hint.textContent = 'No due date'; return; }
    const ms = new Date(el.value).getTime();
    hint.textContent = Number.isFinite(ms) ? 'Shown as ' + fmtDateTime(ms) : 'That date does not look right.';
  }
};

/* ---------- state and events ---------- */
function handleState(snap) {
  const prev = S.snap;
  S.snap = snap;
  applyTheme();
  if (!snap.data.meta.onboardingComplete) { document.body.classList.remove('lock-active'); renderApp(); return; }
  if (snap.flags.phase !== 'idle') {
    const activeId = snap.data.activeSession ? snap.data.activeSession.id : null;
    const prevId = prev && prev.data.activeSession ? prev.data.activeSession.id : null;
    if (prevId !== activeId || (prev && prev.flags.phase === 'idle')) {
      closeAllOverlays(); UI.lockDialog = null; UI.lockDialogError = ''; UI.helpSaved = false; UI.studyWeb = { open: false, url: '', status: 'idle', message: '' };
      UI.lessonAsk = null; UI.lessonAskDraft = ''; UI.freebuffHandoff = null; UI.whiteboard = null;
    }
    const askKey = lessonAskKey(snap.activeLesson);
    if (UI.lessonAsk && UI.lessonAsk.key !== askKey) { UI.lessonAsk = null; UI.lessonAskDraft = ''; }
    if (!snap.activeLesson || !snap.activeLesson.view) { UI.lessonAsk = null; UI.lessonAskDraft = ''; }
    if (snap.flags.phase === 'recall') { UI.lockDialog = null; UI.lockDialogError = ''; UI.helpSaved = false; UI.studyWeb = { open: false, url: '', status: 'idle', message: '' }; }
    renderApp();
    return;
  }
  if (prev && prev.flags.phase !== 'idle' && snap.flags.phase === 'idle') {
    closeAllOverlays();
    UI.lockDialog = null; UI.studyWeb = { open: false, url: '', status: 'idle', message: '' };
    UI.lessonAsk = null; UI.lessonAskDraft = ''; UI.freebuffHandoff = null; UI.whiteboard = null;
    if (snap.flags.summaryKind === 'mock') {
      const rec = ((snap.derived && snap.derived.mockHistory) || []).find(a => a.id === snap.flags.summaryId);
      if (rec && rec.track) UI.olympiadTrack = rec.track;
      UI.view = 'olympiad'; UI.mockReportId = snap.flags.summaryId || null; UI.lastViewKey = '';
    } else if (snap.flags.summaryKind === 'lesson') {
      UI.view = 'lessons'; UI.lessonSummaryId = snap.flags.summaryId || null; UI.lastViewKey = '';
    } else if (snap.flags.summaryId) { UI.view = 'summary'; UI.summaryId = snap.flags.summaryId; UI.summaryFrom = 'focus'; UI.lastViewKey = ''; }
  }
  document.body.classList.remove('lock-active');
  renderApp();
  if (UI.review) { /* keep the flashcard state; no overlay refresh */ }
  else if (UI.modal) {
    if (UI.modal.type === 'task') {
      if (!taskById(UI.modal.taskId)) { closeModal(); return; }
      refreshOverlayPreserve(UI.lastFocusKey); UI.lastFocusKey = null;
    } else if (UI.modal.type === 'sessionSetup') {
      if (!taskById(UI.modal.taskId)) closeModal();
    }
  }
}
function handleTick(p) {
  if (!S.snap || !p) return;
  const prevPhase = S.snap.flags.phase, prevRequires = S.snap.flags.requiresCode, prevWarning = JSON.stringify(S.snap.flags.warning || null);
  if (p.active) S.snap.data.activeSession = p.active;
  S.snap.flags.phase = p.phase; S.snap.flags.warning = p.warning; S.snap.flags.serverNow = p.serverNow; S.snap.flags.requiresCode = p.requiresCode; S.snap.flags.strictUntil = p.strictUntil; S.snap.flags.windowHidden = !!p.windowHidden;
  if (p.phase === 'locked' && UI.studyWeb.open && p.warning && p.warning.kind === 'site') {
    // A link inside Study web was blocked by the main process. Show the calm blocked page, not just a banner.
    UI.studyWeb = { open: true, url: '', status: 'blocked', host: p.warning.appName, message: '' };
    renderLock();
    return;
  }
  if (p.phase !== prevPhase) { renderApp(); return; }
  if (p.phase === 'locked' || p.phase === 'strictWait') {
    if ((p.requiresCode !== prevRequires) || (JSON.stringify(p.warning || null) !== prevWarning && !lockRoot.querySelector('[data-timer]') && p.phase === 'locked' && !UI.studyWeb.open)) { renderLock(); return; }
    updateLockTick(p);
  }
}
function handleKeydown(e) {
  if (S.snap && S.snap.flags.lessonActive && S.snap.flags.phase === 'locked' && !UI.lockDialog && e.key === 'Escape') {
    // Escape never leaves a lesson. Only the unlock code gets out.
    e.preventDefault(); return;
  }
  if (UI.whiteboard && UI.whiteboard.open && e.key === 'Escape') { e.preventDefault(); actions.whiteboardClose(); return; }
  if (e.key === 'Escape') {
    if (UI.lockDialog && S.snap && S.snap.flags.phase === 'locked') { e.preventDefault(); closeLockDialog(); return; }
    if (UI.review) { e.preventDefault(); closeReviewFromKeyboard(); return; }
    if (UI.modal) { e.preventDefault(); closeModal(); return; }
  }
  if (e.key === 'Tab') {
    if (UI.review || UI.modal) { const root = overlayRoot.querySelector('.modal'); if (root) trapFocusIn(root, e); return; }
    if (UI.lockDialog) { const root = lockRoot.querySelector('.lock-dialog'); if (root) trapFocusIn(root, e); return; }
  }
  if (UI.review && !UI.review.done && !UI.review.busy) {
    const tag = (e.target && e.target.tagName) || '';
    if (UI.review.shown && ['1', '2', '3', '4'].includes(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault(); const map = { '1': 'again', '2': 'hard', '3': 'good', '4': 'easy' };
      const b = overlayRoot.querySelector('.rating-btn[data-rating="' + map[e.key] + '"]'); if (b) actions.rateCard(b);
    } else if (!UI.review.shown && (e.key === ' ' || e.key === 'Enter') && tag !== 'BUTTON') {
      e.preventDefault(); actions.reviewShowAnswer();
    }
  }
}
function closeReviewFromKeyboard() { if (UI.review && UI.review.busy) return; actions.closeReview(); }

document.addEventListener('click', (e) => {
  const actionEl = e.target.closest('[data-action]');
  if (!actionEl) {
    const backdrop = e.target.closest('[data-backdrop]');
    if (backdrop && e.target === backdrop && UI.modal && !UI.review) { closeModal(); return; }
    const lockBackdrop = e.target.closest('[data-lock-backdrop]');
    if (lockBackdrop && e.target === lockBackdrop && UI.lockDialog) closeLockDialog();
    return;
  }
  if (actionEl.disabled) return;
  const name = actionEl.dataset.action;
  if (actionEl.closest('form') && actionEl.getAttribute('type') !== 'submit' && !['button'].includes(actionEl.getAttribute('type'))) return;
  if (actionEl.tagName === 'A' && actionEl.getAttribute('href') === '#') e.preventDefault();
  e.preventDefault();
  const fn = actions[name] || (window.PastPapersUI && window.PastPapersUI.actions && window.PastPapersUI.actions[name]);
  if (!fn) return;
  Promise.resolve().then(() => fn(actionEl, e)).catch(err => { console.error(err); toast(errText(err), 'error'); });
});
document.addEventListener('submit', (e) => {
  const form = e.target.closest('form[data-form]');
  if (!form) return;
  e.preventDefault();
  const fn = forms[form.dataset.form] || (window.PastPapersUI && window.PastPapersUI.forms && window.PastPapersUI.forms[form.dataset.form]);
  if (!fn) return;
  Promise.resolve().then(() => fn(form)).catch(err => { console.error(err); setFormError(form, errText(err)); });
});
document.addEventListener('change', (e) => {
  const el = e.target.closest('[data-change]');
  if (!el) return;
  const fn = changes[el.dataset.change] || (window.PastPapersUI && window.PastPapersUI.changes && window.PastPapersUI.changes[el.dataset.change]);
  if (!fn) return;
  Promise.resolve().then(() => fn(el)).catch(err => { toast(errText(err), 'error'); });
});
document.addEventListener('input', (e) => {
  if (e.target.closest && e.target.closest('#steps-editor')) syncEstimateField();
  const el = e.target.closest('[data-input]');
  if (!el) return;
  const fn = inputs[el.dataset.input] || (window.PastPapersUI && window.PastPapersUI.inputs && window.PastPapersUI.inputs[el.dataset.input]);
  if (fn) fn(el);
});
document.addEventListener('keydown', handleKeydown);

applyLanguageDir();

/* ---------- boot ---------- */
async function boot() {
  try { const raw = localStorage.getItem('ontask:drafts'); if (raw) { const parsed = JSON.parse(raw); if (parsed && typeof parsed === 'object') UI.workDraft = parsed; } } catch (e) {}
  renderApp();
  api.onState((snap) => { try { handleState(snap); } catch (e) { console.error(e); } });
  api.onTick((p) => { try { handleTick(p); } catch (e) { console.error(e); } });
  if (api.onWhiteboard) api.onWhiteboard((payload) => {
    try {
      const wb = UI.whiteboard; if (!wb || !wb.open || !payload) return;
      if (payload.session && wb.session && payload.session !== wb.session) return;
      const ink = { image: payload.image, strokes: payload.strokes, strokeData: payload.strokeData || [], width: payload.width, height: payload.height };
      wb.ink = ink; wb.result = null; wb.freebuff = ''; wb.freebuffInfo = null; wb.typed = ''; wb.ocr = { status: 'reading' };
      runWhiteboardOcr(wb, ink);
    } catch (e) { console.error(e); }
  });
  try {
    const snap = await api.getSnapshot();
    handleState(snap);
  } catch (e) {
    document.getElementById('app').innerHTML = '<div class="boot"><div class="boot-brand">' + logoMark(44) + '<span>OnTask</span></div><p class="boot-text">OnTask could not open its local data. Close the app and open it again.</p><p class="boot-text">' + esc(errText(e)) + '</p></div>';
  }
}
boot();
