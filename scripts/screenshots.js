'use strict';
/* Copy UI-test screenshots into docs/screenshots, build a contact sheet and print it to PDF. */
const path = require('path'); const fs = require('fs'); const { spawnSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'out', 'screenshots');
const DOCS = path.join(ROOT, 'docs');
const DEST = path.join(DOCS, 'screenshots');

const GROUPS = [
  ['First run', [
    ['01-onboarding-welcome', 'Welcome and the three promises'],
    ['46-sample-today', 'Skip setup: a small sample workspace with its own unlock code'],
    ['02-onboarding-code', 'Setup shows the unlock code once'],
    ['03-onboarding-mismatch', 'Confirmation catches a mistyped code']
  ]],
  ['Plan and learn', [
    ['04-today', 'Today: Start Here, plan, week summary and evening review'],
    ['05-week', 'Week view with due work and review days'],
    ['06-review', 'Review: due cards and mistakes to fix'],
    ['07-progress', 'Progress: weekly self-check, planned vs actual focus and plan accuracy'],
    ['08-settings', 'Settings: appearance, focus rules and packs']
  ]],
  ['Task and learning loop', [
    ['09-task-learn', 'Task: Learn tab with explanation, worked example and faded practice'],
    ['10-task-practise', 'Task: Practise tab with steps and estimate'],
    ['11-task-recall', 'Task: Recall tab with flashcards'],
    ['12-task-space', 'Task: Space tab with spaced review dates']
  ]],
  ['Active recall', [
    ['13-review-front', 'Card front: say the answer first'],
    ['14-review-answer', 'Card back with a reason and plain-word intervals'],
    ['15-review-complete', 'Review complete'],
    ['45-warmup-review', 'Warm-up review starts the session with mistakes to fix'],
    ['16-review-mistakes', 'Mistakes to fix list'],
    ['47-review-flags', 'Still confusing and needs re-teaching, with the worked example']
  ]],
  ['Focus lock', [
    ['17-session-setup', 'Session setup: estimate, next step, warm-up and strict wait'],
    ['18-focus-lock', 'Focus lock: task, time left and one help path'],
    ['19-focus-warning', 'Leaving focus logs a warning and returns to the lock'],
    ['20-lock-help', 'Help note for the teacher'],
    ['21-lock-wrong-code', 'Wrong code is rejected'],
    ['22-recall', 'Post-session recall before the break'],
    ['23-summary', 'Session summary with focus score'],
    ['24-strict-wait', 'Strict wait countdown'],
    ['49-studyweb-blocked', 'Study web: a blocked site shows a calm blocked page']
  ]],
  ['Classwork and teacher', [
    ['25-teacher-locked', 'Teacher view locked behind the code'],
    ['26-teacher', 'Teacher classwork view'],
    ['27-teacher-marking', 'Marking with feedback and one next step'],
    ['28-teacher-marked', 'Marked work and next revision date'],
    ['29-student-feedback', 'Student sees feedback and next revision date'],
    ['48-classwork-submitted', 'Submitted answer stays visible and can be updated']
  ]],
  ['Dark mode and rules', [
    ['30-settings-dark', 'Settings in dark mode'],
    ['31-rules-modal', 'Focus rules need the unlock code'],
    ['32-today-dark', 'Today in dark mode']
  ]],
  ['Small screens (320 px)', [
    ['33-mobile-today', 'Today at 320 px'],
    ['34-mobile-week', 'Week at 320 px'],
    ['35-mobile-review', 'Review at 320 px'],
    ['36-mobile-progress', 'Progress at 320 px'],
    ['37-mobile-settings', 'Settings at 320 px'],
    ['38-mobile-task', 'Task modal at 320 px'],
    ['44-onboarding-320', 'Onboarding at 320 px: CTA above the fold'],
    ['57-mobile320-lock', 'Focus lock at 320 px: footer fits'],
    ['58-mobile320-recall', 'Post-session recall at 320 px: save button fits']
  ]],
  ['390 px, light and dark', [
    ['50-mobile390-today', 'Today at 390 px, light'],
    ['51-mobile390-week', 'Week at 390 px, light'],
    ['52-mobile390-review', 'Review at 390 px, light'],
    ['53-mobile390-progress', 'Progress at 390 px, light'],
    ['54-mobile390-settings', 'Settings at 390 px, light'],
    ['55-mobile390-dark-today', 'Today at 390 px, dark'],
    ['56-mobile390-dark-progress', 'Progress at 390 px, dark']
  ]],
  ['900 px, light and dark', [
    ['59-tablet900-today', 'Today at 900 px, light'],
    ['60-tablet900-week', 'Week at 900 px, light'],
    ['61-tablet900-progress-dark', 'Progress at 900 px, dark']
  ]],
  ['1920 px, light and dark', [
    ['40-wide-today', 'Today at 1920 px, light'],
    ['62-wide1920-today-dark', 'Today at 1920 px, dark'],
    ['63-wide1920-review-dark', 'Review at 1920 px, dark'],
    ['64-wide1920-settings', 'Settings at 1920 px, light']
  ]],
  ['Tablet, wide and empty states', [
    ['39-tablet-week', 'Week at tablet width'],
    ['41-empty-today', 'Empty workspace: Today'],
    ['42-empty-progress', 'Empty workspace: Progress'],
    ['43-empty-teacher', 'Empty workspace: Teacher']
  ]],
  ['Lesson Lock', [
    ['65-lessons-library', 'Lessons: type any topic, pick a level and start a real lesson'],
    ['66-lesson-teach', 'Lesson lock: teach step with worked example and progress path'],
    ['67-lesson-blocked-warning', 'Lesson lock: Notes blocked and closed, Freebuff stays allowed'],
    ['68-lesson-question', 'Lesson lock: try-it question marked by the app'],
    ['69-lesson-reteach', 'Lesson lock: wrong answer re-teaches another way before the retry'],
    ['70-lesson-celebration', 'Lesson lock: celebration, step path and summary'],
    ['71-lesson-summary', 'Lessons: saved summary with what was learned, right first try and time'],
    ['72-lesson-early-end', 'Lessons: early end with the unlock code saved as left early'],
    ['74-lesson-editor', 'Teacher: class lesson editor with teach steps, answer keys and mark scheme'],
    ['73-teacher-class-lessons', 'Teacher: class lessons listed, carried in class packs']
  ]],
  ['Lesson browser, generator and more subjects', [
    ['75-lesson-browser-search', 'Lesson browser: matching bank lessons with subject and level labels'],
    ['76-lesson-browser-generate', 'Lesson browser: no bank match offers a generated lesson with an honest scope note'],
    ['77-generated-lesson', 'Generated lesson: Lesson Lock teaches a topic outside the bank and shows the offline limit'],
    ['78-lesson-history', 'History lesson: built-in lesson in Lesson Lock'],
    ['79-lesson-spanish', 'Spanish lesson: built-in lesson in Lesson Lock'],
    ['80-lesson-geography', 'Geography lesson: built-in lesson in Lesson Lock']
  ]],
  ['Olympiad hub, IMO/IChO/BIO lessons and Ask tutor', [
    ['81-olympiad-hub', 'Olympiad hub: IMO, IChO and BIO tracks with progress, 36 taught topics plus a hard problem set per unit'],
    ['82-olympiad-imo-lesson', 'IMO lesson in Lesson Lock with the Ask box open'],
    ['83-ask-panel', 'Ask panel during an IMO lesson: local answer from the lesson glossary with a worked example'],
    ['84-olympiad-icho-lesson', 'IChO chemistry lesson in Lesson Lock with Ask'],
    ['85-olympiad-bio-lesson', 'BIO informatics lesson in Lesson Lock with Ask'],
    ['86-olympiad-hub-320', 'Olympiad hub at 320 px'],
    ['87-ask-320-light', 'Ask panel at 320 px, light mode'],
    ['88-ask-320-dark', 'Ask panel at 320 px, dark mode'],
    ['89-ask-1920', 'Ask panel at 1920 px, light mode'],
    ['90-olympiad-study-today', 'Round 8 hub: Study today card with next lesson and nearest mock paper date, plus timed mock papers'],
    ['91-mock-paper-timer', 'Timed mock paper in Lesson Lock: visible countdown timer, question path and Freebuff handoff'],
    ['92-mock-score-report-redo', 'Mock paper score report: score, time taken, per-topic weaknesses, key points and redo missed topic button']
  ]],
  ['Trial Revision Planner and whiteboard answer marking', [
    ['93-planner', 'Trial Revision Planner: Today card, exam and competition countdowns, weights, checklist and day plan'],
    ['94-planner-320', 'Trial Revision Planner at 320 px: big Start buttons, no horizontal overflow'],
    ['95-planner-timetable', 'Week A / Week B timetable editor with real school lessons and saved edit'],
    ['98-whiteboard-ocr', 'Whiteboard answer: ink saved, offline Tesseract recognised handwriting shown clearly with edit box to fix misread words and Freebuff handoff button'],
    ['96-whiteboard-marked', 'Whiteboard answer: OCR text edited and marked point by point with missing points taught and ink kept'],
    ['97-whiteboard-320', 'Marked whiteboard answer at 320 px, no horizontal overflow']
  ]]
];
// Lesson flow at every size and theme: 320, 390, 900 and 1920 px in light and dark.
const lessonMatrix = [];
for (const [size, label] of [['320', '320 px'], ['390', '390 px'], ['900', '900 px'], ['1920', '1920 px']]) {
  for (const theme of ['light', 'dark']) {
    const t = theme === 'light' ? 'Light' : 'Dark';
    lessonMatrix.push([size + '-' + theme + '-lesson-teach', label + ', ' + t + ': teach step and worked example']);
    lessonMatrix.push([size + '-' + theme + '-lesson-question', label + ', ' + t + ': try-it question']);
    lessonMatrix.push([size + '-' + theme + '-lesson-reteach', label + ', ' + t + ': wrong answer re-taught another way']);
    lessonMatrix.push([size + '-' + theme + '-lesson-done', label + ', ' + t + ': celebration and lesson summary']);
  }
}
GROUPS.push(['Lesson Lock flow at 320/390/900/1920, light and dark', lessonMatrix]);

function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

function main() {
  if (!fs.existsSync(SRC)) { console.error('No screenshots in out/screenshots. Run the UI tests first.'); process.exit(1); }
  fs.mkdirSync(DEST, { recursive: true });
  for (const f of fs.readdirSync(DEST)) if (f.endsWith('.png')) fs.unlinkSync(path.join(DEST, f));
  const missing = [];
  let count = 0;
  for (const [, items] of GROUPS) for (const [name] of items) {
    const from = path.join(SRC, name + '.png');
    if (!fs.existsSync(from)) { missing.push(name); continue; }
    fs.copyFileSync(from, path.join(DEST, name + '.png')); count++;
  }
  const sections = GROUPS.map(([title, items]) => {
    const figs = items.filter(([name]) => fs.existsSync(path.join(DEST, name + '.png'))).map(([name, cap]) =>
      '<figure><a href="screenshots/' + name + '.png"><img src="screenshots/' + name + '.png" alt="' + esc(cap) + '"></a><figcaption><span class="num">' + esc(name.slice(0, 2)) + '</span>' + esc(cap) + '</figcaption></figure>'
    ).join('\n');
    return '<section><h2>' + esc(title) + '</h2><div class="grid">' + figs + '</div></section>';
  }).join('\n');
  const html = '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>OnTask screenshots</title><style>' +
    '@page { size: A4; margin: 12mm 11mm; }' +
    '* { box-sizing: border-box; }' +
    'body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Inter", "Helvetica Neue", Arial, sans-serif; color: #17352d; background: #fff; font-size: 10pt; line-height: 1.35; }' +
    'header { border-bottom: 2px solid #1f6f5c; padding-bottom: 10px; margin-bottom: 14px; display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; }' +
    'h1 { font-family: Georgia, "Newsreader", serif; font-size: 26pt; font-weight: 500; margin: 0; letter-spacing: -0.01em; }' +
    '.sub { color: #5c6f68; font-size: 9pt; margin: 4px 0 0; max-width: 105mm; }' +
    '.meta { text-align: right; color: #5c6f68; font-size: 8.5pt; }' +
    'h2 { font-size: 11pt; text-transform: uppercase; letter-spacing: 0.09em; color: #1f6f5c; margin: 14px 0 7px; border-bottom: 1px solid #dbe5e0; padding-bottom: 4px; }' +
    'section { break-inside: auto; }' +
    '.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 9px 12px; }' +
    'figure { margin: 0; break-inside: avoid; }' +
    'figure img { width: 100%; display: block; border: 1px solid #d5dfda; border-radius: 6px; background: #f4f7f5; }' +
    'figcaption { font-size: 8.2pt; color: #33473f; padding-top: 3px; }' +
    '.num { display: inline-block; min-width: 17px; font-weight: 700; color: #1f6f5c; }' +
    'footer { margin-top: 14px; border-top: 1px solid #dbe5e0; padding-top: 7px; font-size: 8pt; color: #5c6f68; }' +
    '</style></head><body><header><div><h1>OnTask</h1><p class="sub">Screens from the Electron UI tests, captured under a virtual display. Focus, classwork and Lesson Lock: light and dark, 320 px to 1920 px, plus empty states.</p></div><div class="meta">' + count + ' screenshots<br>18 December 2026<br>OnTask 1.0.0</div></header>' +
    sections + '<footer>Full-size images are in docs/screenshots/. The demo data uses the test unlock code ON-TASK-2026. OnTask is local only and never plays sound.</footer></body></html>';
  fs.writeFileSync(path.join(DOCS, 'contact-sheet.html'), html);
  console.log('[screenshots] copied ' + count + ' images to docs/screenshots' + (missing.length ? ' (missing: ' + missing.join(', ') + ')' : ''));
  const electron = path.join(ROOT, 'node_modules', '.bin', 'electron');
  const res = spawnSync(electron, [path.join(ROOT, 'scripts', 'contact-sheet-main.js'), '--no-sandbox', '--disable-gpu'], { cwd: ROOT, stdio: 'inherit', env: { ...process.env, ELECTRON_DISABLE_SANDBOX: '1' } });
  if (res.status !== 0) { console.error('[screenshots] PDF step failed'); process.exit(res.status || 1); }
  const pdf = path.join(DOCS, 'OnTask-screenshots.pdf');
  console.log('[screenshots] wrote ' + pdf + ' (' + Math.round(fs.statSync(pdf).size / 1024) + ' KB)');
}
main();
