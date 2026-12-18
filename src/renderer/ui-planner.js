/* OnTask renderer: Trial Revision Planner views (Round 10). */
'use strict';

function plannerCountdownText(days) { return days <= 0 ? 'Today' : days === 1 ? 'Tomorrow' : 'In ' + days + ' days'; }
function plannerExamMs(e) { const P = window.OnTaskPlanner; return P ? P.examDate(e) : e.at; }
function plannerCompMs(c) { const P = window.OnTaskPlanner; return P ? P.dateMs(c.y, c.m, c.d, c.h, c.min) : c.at; }
function plannerCodeSubject(code) {
  const c = String(code || '').trim().toLowerCase();
  const map = { ch2: 'chemistry', en4: 'english-language', ph2: 'physics', gy1: 'geography', ma1: 'maths', co1: 'computer-science', sp1: 'spanish', by2: 'biology', dt1: 'design-technology', form: 'form', tutor: 'form', pshe: 'pshe' };
  return map[c] || (c ? c : '');
}
function plannerWeekLetterFor(d) { const P = window.OnTaskPlanner; return P ? P.weekLetter(d) : 'A'; }
function plannerBlockResourceHtml(b) {
  const r = b.resource || {};
  if (r.type === 'lesson' && r.lessonId) return '<span class="planner-res">' + icon('book', 13) + ' OnTask lesson: ' + esc(r.lessonId) + '</span>';
  if (r.type === 'paper' && r.paperId) return '<span class="planner-res">' + icon('clock', 13) + ' OnTask mock paper: ' + esc(r.paperId) + '</span>';
  if (r.type === 'generate') return '<span class="planner-res">' + icon('spark', 13) + ' OnTask generated lesson: ' + esc(r.topic || b.title) + '</span>';
  return '<span class="planner-res">' + esc(b.resourceLabel || b.title) + '</span>';
}
function plannerBlockHtml(b, completed) {
  const isDone = !!(completed && completed[b.id]);
  const subj = b.subjectLabel || b.subject || '';
  const startLabel = esc(fmtTime(b.start)) + '–' + esc(fmtTime(b.end));
  return '<article class="planner-block' + (b.revisit ? ' is-revisit' : '') + (isDone ? ' is-done' : '') + '" data-block-id="' + attr(b.id) + '">' +
    '<div class="planner-block-time">' + icon('clock', 13) + '<span>' + startLabel + '</span><span class="planner-dur">' + b.minutes + ' min</span></div>' +
    '<div class="planner-block-main"><p class="planner-block-subject">' + esc(subj) + (b.kind === 'exam' ? '' : ' · ' + esc(b.kind === 'imo' ? 'IMO' : b.kind === 'bio' ? 'BIO' : 'UKChO / IChO')) + (b.revisit ? ' · Revisit within 3 days' : '') + '</p>' +
    '<h3 class="planner-block-title">' + esc(b.title) + '</h3>' + plannerBlockResourceHtml(b) +
    (b.reflowedFrom ? '<p class="planner-reflow-note">' + icon('rotate', 12) + ' Moved here after a missed session.</p>' : '') +
    (b.checklistNote ? '<p class="planner-note">' + esc(b.checklistNote) + '</p>' : '') + '</div>' +
    '<div class="planner-block-actions"><button type="button" class="btn btn-primary btn-sm" data-action="plannerStartBlock" data-block-id="' + attr(b.id) + '">' + icon('play', 14) + ' Start block</button>' +
    (isDone ? '<span class="badge is-done">Done</span>' : '<button type="button" class="btn btn-secondary btn-sm" data-action="plannerDone" data-block-id="' + attr(b.id) + '">' + icon('check', 14) + ' Done</button><button type="button" class="btn btn-quiet btn-sm" data-action="plannerMiss" data-block-id="' + attr(b.id) + '">Missed</button>') +
    '</div></article>';
}
function plannerTodayCardHtml(plan, today) {
  if (!plan || !today) return '';
  const next = today.next;
  const exams = (today.exams || []).filter(e => !e.passed);
  const comps = (today.competitions || []).filter(c => !c.passed);
  const nextHtml = next ? '<div class="planner-today-next"><p class="eyebrow">' + icon('play', 14) + ' Next block</p><h3 class="planner-next-title">' + esc(next.title) + '</h3><p class="planner-next-meta">' + esc(fmtDate(next.start, { weekday: 'short', day: 'numeric', month: 'short' })) + ' · ' + esc(fmtTime(next.start)) + '–' + esc(fmtTime(next.end)) + ' · ' + esc(next.subjectLabel || next.subject) + '</p>' + plannerBlockResourceHtml(next) + '<button type="button" class="btn btn-primary btn-lg planner-next-btn" data-action="plannerStartBlock" data-block-id="' + attr(next.id) + '">' + icon('play', 18) + ' Start next block</button></div>' : '<div class="planner-today-next"><p class="eyebrow">Next block</p><h3 class="planner-next-title">No blocks left in the plan.</h3></div>';
  const examHtml = '<div class="planner-counts"><p class="eyebrow">' + icon('target', 14) + ' Exam countdowns</p><ul class="planner-count-list">' + exams.map(e => '<li><span class="planner-count-name">' + esc(e.title) + '</span><span class="planner-count-when">' + esc(fmtDate(plannerExamMs(e), { weekday: 'short', day: 'numeric', month: 'short' })) + ' ' + esc(fmtTime(plannerExamMs(e))) + '</span><span class="planner-count-days">' + esc(plannerCountdownText(e.daysUntil)) + '</span></li>').join('') + '</ul>' +
    '<p class="eyebrow planner-comp-head">' + icon('spark', 14) + ' Competitions</p><ul class="planner-count-list">' + comps.map(c => '<li><span class="planner-count-name">' + esc(c.title) + '</span><span class="planner-count-when">' + esc(fmtDate(plannerCompMs(c), { day: 'numeric', month: 'short', year: 'numeric' })) + '</span><span class="planner-count-days">' + esc(plannerCountdownText(c.daysUntil)) + '</span></li>').join('') + '<li><span class="planner-count-name">IMO 2028 target</span><span class="planner-count-when">Daily IMO training through trials</span><span class="planner-count-days">On track</span></li></ul></div>';
  return '<section class="card planner-today-card" aria-labelledby="planner-today-title">' +
    '<div class="planner-today-head"><div><p class="eyebrow">' + icon('today', 14) + ' Today card</p><h2 class="section-title" id="planner-today-title">Trials: 7 Jan to 15 Jan 2027</h2><p class="section-note">Next block, exam countdowns and competitions. Plan runs 18 Dec 2026 to 21 Jan 2027.</p></div><button type="button" class="btn btn-secondary" data-action="go" data-view="planner">Open planner ' + icon('arrowRight', 15) + '</button></div>' +
    '<div class="planner-today-grid">' + nextHtml + examHtml + '</div></section>';
}
function plannerTimetableEditorHtml(tt) {
  const P = window.OnTaskPlanner; if (!P) return '';
  const wk = UI.plannerWeek === 'B' ? 'B' : 'A';
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const dayNames = { Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday' };
  const rows = days.map(day => {
    const cells = tt[wk] && tt[wk][day] ? tt[wk][day] : {};
    return '<div class="planner-tt-day"><h4>' + dayNames[day] + '</h4><div class="planner-tt-slots">' + P.SLOT_TIMES.map(t => {
      const c = cells[t.key]; const code = c ? (c.code || c.subject || '') : '';
      const label = t.key.slice(0, 2) + ':' + t.key.slice(2);
      return '<label class="planner-tt-slot"><span>' + label + '</span><input class="input" type="text" name="' + wk + '_' + day + '_' + t.key + '" value="' + attr(code) + '" maxlength="24" placeholder="Free" aria-label="' + dayNames[day] + ' ' + label + ' class or free"></label>';
    }).join('') + '</div></div>';
  }).join('');
  return '<section class="card planner-section planner-tt-card" aria-labelledby="planner-tt-title"><div class="card-head"><div><p class="eyebrow">' + icon('week', 14) + ' School timetable</p><h2 class="section-title" id="planner-tt-title">Week A / Week B timetable editor</h2><p class="section-note">This is sb\'s real two-week timetable as the default. Leave a slot blank for a free period. Study blocks never go over a lesson. After school, evenings, weekends and the Christmas holidays (19 Dec to 4 Jan) are used for revision.</p></div></div>' +
    '<div class="planner-tt-tabs" role="tablist" aria-label="Timetable week"><button type="button" class="btn ' + (wk === 'A' ? 'btn-primary' : 'btn-secondary') + '" data-action="plannerWeek" data-week="A" role="tab" aria-selected="' + (wk === 'A') + '">Week A</button><button type="button" class="btn ' + (wk === 'B' ? 'btn-primary' : 'btn-secondary') + '" data-action="plannerWeek" data-week="B" role="tab" aria-selected="' + (wk === 'B') + '">Week B</button><span class="form-hint">Week A = week of Mon 14 Dec 2026. This week is Week ' + plannerWeekLetterFor(S.snap.derived.now) + '.</span></div>' +
    '<form data-form="plannerTimetable" novalidate><input type="hidden" name="week" value="' + wk + '"><div class="planner-tt-grid">' + rows + '</div><p class="form-error" role="alert" hidden></p><div class="planner-tt-actions"><button type="submit" class="btn btn-primary">' + icon('check', 16) + ' Save timetable</button><span class="form-hint">Codes: Ch2 Chemistry, En4 English, Ph2 Physics, Gy1 Geography, Ma1 Maths, Co1 Computer Science, Sp1 Spanish, By2 Biology, Dt1 DT, FORM/Tutor, PSHE.</span></div></form></section>';
}
function plannerView() {
  const P = window.OnTaskPlanner, d = S.snap.derived;
  if (!P) return '<div class="page planner-page">' + pageHead('Planner', 'Trial Revision Planner', 'The planner engine did not load. Close and open OnTask again.') + '</div>';
  const plan = d.planner, today = d.plannerToday;
  const dataPl = S.snap.data.planner || {};
  const checked = dataPl.checked || {};
  const completed = dataPl.completed || {};
  const tt = dataPl.timetable || P.DEFAULT_TIMETABLE;
  const head = pageHead('Trials · 18 Dec 2026 to 21 Jan 2027', 'Trial Revision Planner', 'Every school lesson counts for its subject. Outside lessons the time is weighted to your subjects and competitions. Miss a block and it moves to the next free slot.', '<button type="button" class="btn btn-secondary" data-action="plannerReset">' + icon('rotate', 15) + 'Reset plan view</button>');
  const firstExam = P.examDate(P.EXAM_DATES[0]);
  const pre = (plan ? plan.blocks : []).filter(b => b.kind === 'exam' && b.start < firstExam);
  const totalPre = pre.reduce((a, b) => a + b.minutes, 0) || 1;
  const subjMins = {}; pre.forEach(b => { subjMins[b.subject] = (subjMins[b.subject] || 0) + b.minutes; });
  const weightRows = Object.keys(P.WEIGHTS).map(k => {
    const mins = subjMins[k] || 0, share = Math.round(1000 * mins / totalPre) / 10;
    return '<li class="planner-weight-row"><span class="planner-weight-name">' + esc(P.SUBJECT_LABELS[k]) + '</span><span class="planner-weight-target">Target ' + P.WEIGHTS[k] + '%</span><span class="planner-weight-share">' + share + '%</span><span class="planner-weight-bar" aria-hidden="true"><span style="width:' + Math.min(100, share * 4) + '%"></span></span></li>';
  }).join('');
  const weightsHtml = '<section class="card planner-section planner-weights" aria-labelledby="planner-weights-title"><div class="card-head"><div><p class="eyebrow">' + icon('target', 14) + ' Balance</p><h2 class="section-title" id="planner-weights-title">Weighted study time outside school lessons</h2><p class="section-note">Share of exam-subject revision time from 18 Dec up to the first exam. Maths is lighter because sb is comfortable in it; the five heavy subjects get the most time.</p></div></div><ul class="planner-weight-list">' + weightRows + '</ul></section>';
  const byDay = {}; (plan ? plan.blocks : []).forEach(b => { (byDay[b.dateKey] = byDay[b.dateKey] || []).push(b); });
  const todayKey = P.keyOf(d.now);
  const dayKeys = Object.keys(byDay).sort();
  const blocksHtml = '<section class="planner-section" aria-labelledby="planner-plan-title"><div class="section-head"><div><p class="eyebrow">' + icon('week', 14) + ' Day plan</p><h2 class="section-title" id="planner-plan-title">Every block and its exact resource</h2><p class="section-note">' + (plan ? plan.blocks.length : 0) + ' blocks. Opening a block goes straight into that OnTask lesson or mock paper. Revisit blocks repeat weak topics within 3 days.</p></div></div>' +
    (plan && dayKeys.length ? '<div class="planner-days">' + dayKeys.map(dk => {
      const blocks = byDay[dk].slice().sort((a, b) => a.start - b.start);
      const dayStart = blocks[0].start;
      const isToday = dk === todayKey;
      return '<section class="planner-day' + (isToday ? ' is-today' : '') + '" aria-label="' + esc(fmtDate(dayStart, { weekday: 'long', day: 'numeric', month: 'long' })) + '"><header class="planner-day-head"><h3>' + esc(fmtDate(dayStart, { weekday: 'short', day: 'numeric', month: 'short' })) + '</h3>' + (isToday ? '<span class="today-pill">Today</span>' : '') + '<span class="planner-day-count">' + blocks.length + (blocks.length === 1 ? ' block' : ' blocks') + '</span></header>' + blocks.map(b => plannerBlockHtml(b, completed)).join('') + '</section>';
    }).join('') + '</div>' : '<div class="card planner-empty"><p>No blocks are scheduled. Check the timetable or reset the plan.</p></div>') + '</section>';
  const checkHtml = '<section class="planner-section" aria-labelledby="planner-check-title"><div class="section-head"><div><p class="eyebrow">' + icon('check', 14) + ' School lists</p><h2 class="section-title" id="planner-check-title">Topic checklists</h2><p class="section-note">Tick a topic when it is secure. The planner reflows around ticked and weak topics. Physics black-cross excluded points are not scheduled.</p></div></div><div class="planner-checks">' + Object.keys(P.CHECKLISTS).map(subj => {
    const items = P.CHECKLISTS[subj] || [];
    if (!items.length) return '';
    const rows = items.map(it => {
      const key = subj + '|' + it.id; const on = !!checked[key];
      return '<li class="planner-check-row' + (it.excluded ? ' is-excluded' : '') + '"><button type="button" class="planner-check-btn' + (on ? ' is-on' : '') + '" data-action="plannerTopic" data-subject="' + attr(subj) + '" data-topic="' + attr(it.id) + '" aria-pressed="' + (on ? 'true' : 'false') + '"' + (it.excluded ? ' disabled' : '') + '>' + (it.excluded ? icon('x', 13) : on ? icon('check', 13) : '<span class="planner-check-box" aria-hidden="true"></span>') + '<span>' + esc(it.title) + '</span></button>' +
        (it.excluded ? '<span class="planner-tag is-excluded">Excluded · not scheduled</span>' : it.bold ? '<span class="planner-tag">Extension / bold</span>' : subj === 'chemistry' ? '<span class="planner-tag">Core (non-bold)</span>' : '') + '</li>';
    }).join('');
    return '<details class="card planner-check-group" open><summary><span class="planner-check-subject">' + esc(P.SUBJECT_LABELS[subj] || subj) + '</span><span class="planner-check-count">' + items.filter(i => !i.excluded).length + ' topics</span></summary><ul class="planner-check-list">' + rows + '</ul></details>';
  }).join('') + '</div></section>';
  return '<div class="page planner-page">' + head + plannerTodayCardHtml(plan, today) + weightsHtml + plannerTimetableEditorHtml(tt) + checkHtml + blocksHtml + '<p class="planner-foot">All times are local. No sound. Works offline. The planner runs inside Lesson Lock and the Today card stays on the Today page.</p></div>';
}
