'use strict';
/*
 * Electron UI tests for OnTask. Run under a virtual display:
 *   .tools/run-with-display.sh node tests/ui/run-ui-tests.js
 * Screenshots are written to out/screenshots/.
 */
const path = require('path');
const fs = require('fs');
const os = require('os');
const assert = require('assert');
const { _electron: electron } = require('playwright-core');
const { layout } = require('../helpers/handwriting');

const ROOT = path.resolve(__dirname, '..', '..');
const SHOTS = path.join(ROOT, 'out', 'screenshots');
const CODE = 'ON-TASK-2026';
const results = [];
let current = null;

function tmpDir(prefix) { return fs.mkdtempSync(path.join(os.tmpdir(), prefix || 'ontask-ui-')); }

async function launch(opts) {
  const o = opts || {};
  const dataDir = o.dataDir || tmpDir();
  let app = null;
  try {
    app = await electron.launch({
      executablePath: path.join(ROOT, 'node_modules', 'electron', 'dist', 'electron'),
      args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--user-data-dir=' + path.join(dataDir, 'profile'), ROOT],
      env: { ...process.env, ELECTRON_DISABLE_SANDBOX: '1', ONTASK_TEST_MODE: '1', ONTASK_DATA_DIR: dataDir, ...(o.seed ? { ONTASK_SEED: 'demo' } : {}), ...(o.env || {}) },
      timeout: 30000
    });
    const page = await app.firstWindow();
    const errors = [];
    page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
    page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
    await page.waitForSelector(o.selector || '.app-shell, .onboard, .lock-screen', { timeout: 30000 });
    await page.waitForTimeout(500);
    return { app, page, dataDir, errors };
  } catch (err) {
    if (app) { try { await app.close(); } catch (e) {} }
    throw err;
  }
}

async function resize(app, w, h) {
  await app.evaluate(({ BrowserWindow }, size) => {
    const win = BrowserWindow.getAllWindows()[0];
    if (win) { win.setSize(size.w, size.h); win.center(); }
  }, { w, h });
  await new Promise(r => setTimeout(r, 350));
}

async function shot(page, name) {
  fs.mkdirSync(SHOTS, { recursive: true });
  await page.waitForTimeout(250);
  await page.evaluate(() => { const t = document.getElementById('toast-root'); if (t) { t.className = 'toast'; t.style.display = 'none'; } });
  await page.waitForTimeout(80);
  await page.screenshot({ path: path.join(SHOTS, name + '.png') });
  await page.evaluate(() => { const t = document.getElementById('toast-root'); if (t) t.style.display = ''; });
}

async function click(page, sel) {
  const loc = page.locator(sel).filter({ visible: true }).first();
  await loc.waitFor({ state: 'visible', timeout: 8000 });
  await loc.click();
  await page.waitForTimeout(250);
}

async function fill(page, sel, value) {
  const loc = page.locator(sel).filter({ visible: true }).first();
  await loc.waitFor({ state: 'visible', timeout: 8000 });
  await loc.fill(value);
}

async function text(page) { return page.evaluate(() => document.body.innerText); }

async function waitText(page, needle, timeout) {
  await page.waitForFunction((s) => document.body.innerText.toLowerCase().includes(String(s).toLowerCase()), needle, { timeout: timeout || 8000 });
}

let testIndex = 0;
async function test(name, fn) {
  testIndex += 1;
  if (process.env.ONTASK_UI_ONLY && !process.env.ONTASK_UI_ONLY.split(',').some((p) => name.includes(p.trim()))) return;
  if (process.env.ONTASK_UI_FROM && testIndex < Number(process.env.ONTASK_UI_FROM)) return;
  if (process.env.ONTASK_UI_TO && testIndex > Number(process.env.ONTASK_UI_TO)) return;
  current = { name, ok: false, error: null };
  const started = Date.now();
  try {
    await fn();
    current.ok = true;
    console.log('PASS  ' + name + '  (' + (Date.now() - started) + ' ms)');
  } catch (e) {
    current.error = e && e.message ? e.message : String(e);
    console.log('FAIL  ' + name + '\n      ' + current.error.split('\n')[0]);
    try { fs.mkdirSync(SHOTS, { recursive: true }); } catch (e2) {}
  }
  results.push(current);
  current = null;
}

async function noHorizontalOverflow(page, label) {
  const m = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, bw: document.body.scrollWidth }));
  assert.ok(m.sw <= m.iw + 1, label + ': page scrollWidth ' + m.sw + ' > viewport ' + m.iw);
  assert.ok(m.bw <= m.iw + 1, label + ': body scrollWidth ' + m.bw + ' > viewport ' + m.iw);
}
async function noMobileNavOverlap(page, label) {
  const m = await page.evaluate(() => {
    const nav = document.querySelector('.mobile-nav');
    const items = Array.from(document.querySelectorAll('.mobile-nav-item'));
    const labels = items.map(it => {
      const sp = it.querySelector(':scope > span:not(.mobile-badge)');
      const b = it.getBoundingClientRect();
      const r = (sp || it).getBoundingClientRect();
      return { text: sp ? sp.textContent : '', left: r.left, right: r.right, top: r.top, bottom: r.bottom, bLeft: b.left, bRight: b.right, scrollW: sp ? sp.scrollWidth : 0, clientW: sp ? sp.clientWidth : 0 };
    });
    const nr = nav ? nav.getBoundingClientRect() : null;
    return { labels, nav: nr ? { left: nr.left, right: nr.right, top: nr.top, bottom: nr.bottom } : null, iw: window.innerWidth };
  });
  assert.ok(m.nav, label + ': mobile nav exists');
  assert.equal(m.labels.length, 8, label + ': eight bottom-bar tabs, got ' + m.labels.length);
  m.labels.forEach((l, i) => {
    assert.ok(l.text && l.text.trim().length > 0, label + ': tab ' + i + ' has a label');
    assert.ok(l.left >= l.bLeft - 1 && l.right <= l.bRight + 1, label + ': label "' + l.text + '" stays inside its tab, label ' + l.left + '-' + l.right + ' tab ' + l.bLeft + '-' + l.bRight);
    assert.ok(l.scrollW <= l.clientW + 1, label + ': label "' + l.text + '" is clipped, scroll ' + l.scrollW + ' client ' + l.clientW);
    if (i > 0) assert.ok(m.labels[i - 1].right <= l.left + 0.5, label + ': labels "' + m.labels[i - 1].text + '" and "' + l.text + '" overlap');
  });
  assert.ok(m.nav.left >= -1 && m.nav.right <= m.iw + 1, label + ': bottom bar fits the viewport');
}

async function main() {
  fs.rmSync(SHOTS, { recursive: true, force: true });
  fs.mkdirSync(SHOTS, { recursive: true });

  /* ---------- 1. Onboarding on a fresh install ---------- */
  await test('onboarding: code shown once, confirmation checked, workspace opens', async () => {
    const { app, page, dataDir, errors } = await launch({ selector: '.onboard' });
    try {
      await shot(page, '01-onboarding-welcome');
      await resize(app, 320, 700);
      const cta = await page.locator('[data-action="onboardStart"]').boundingBox();
      assert.ok(cta && cta.y + cta.height <= 700, 'onboarding CTA should be above the fold at 320 px, got ' + JSON.stringify(cta));
      await noHorizontalOverflow(page, '320/onboarding');
      await shot(page, '44-onboarding-320');
      await resize(app, 1320, 880);
      await click(page, '[data-action="onboardStart"]');
      await page.waitForSelector('[data-testid="setup-code"]');
      const code = (await page.locator('[data-testid="setup-code"]').innerText()).trim();
      assert.match(code, /^[A-Z2-9]{4}(-[A-Z2-9]{4}){4}$/);
      await shot(page, '02-onboarding-code');
      await click(page, '[data-action="onboardWritten"]');
      await fill(page, '#ob-code', 'WRONG-CODE-0000');
      await fill(page, '#ob-name', 'Shaurjesh');
      await fill(page, '#ob-class', 'Year 11');
      await fill(page, '#ob-teacher', 'Ms Patel');
      await click(page, 'form[data-form="onboard"] button[type="submit"]');
      await page.waitForFunction(() => { const e = document.querySelector('form[data-form="onboard"] .form-error'); return e && !e.hidden && e.textContent.length > 0; });
      assert.match(await page.locator('form[data-form="onboard"] .form-error').innerText(), /does not match/i);
      await shot(page, '03-onboarding-mismatch');
      await click(page, '[data-action="onboardShowCode"]');
      await page.waitForSelector('[data-testid="setup-code"]');
      await click(page, '[data-action="onboardWritten"]');
      assert.equal(await page.locator('#ob-name').inputValue(), 'Shaurjesh', 'name should stay after Show the code again');
      assert.equal(await page.locator('#ob-class').inputValue(), 'Year 11', 'class should stay after Show the code again');
      assert.equal(await page.locator('#ob-teacher').inputValue(), 'Ms Patel', 'teacher should stay after Show the code again');
      await fill(page, '#ob-code', code);
      await click(page, 'form[data-form="onboard"] button[type="submit"]');
      await page.waitForSelector('.app-shell', { timeout: 10000 });
      await page.waitForFunction(() => /Good (morning|afternoon|evening)/.test(document.body.innerText), null, { timeout: 8000 });
      const raw = fs.readFileSync(path.join(dataDir, 'state.json'), 'utf8');
      assert.ok(!raw.includes(code), 'plain code must not be stored');
      assert.ok(!raw.includes(code.replace(/-/g, '')), 'normalised code must not be stored');
      assert.ok(raw.includes('codeHash'));
      assert.deepEqual(errors, []);
    } finally { await app.close(); }
  });

  await test('onboarding: skip setup and try a small sample workspace', async () => {
    const { app, page, dataDir, errors } = await launch({ selector: '.onboard' });
    try {
      await waitText(page, 'Try a sample workspace');
      await click(page, '[data-action="onboardSample"]');
      await page.waitForSelector('.app-shell', { timeout: 10000 });
      await waitText(page, 'This is a sample workspace');
      await waitText(page, 'Sample student');
      await waitText(page, 'An Inspector Calls');
      await shot(page, '46-sample-today');
      await click(page, '[data-action="go"][data-view="settings"]');
      await waitText(page, 'Set up my own workspace');
      await click(page, '[data-action="resetSample"]');
      await waitText(page, 'Tap again to clear the sample');
      await click(page, '[data-action="resetSample"]');
      await page.waitForSelector('.onboard', { timeout: 10000 });
      await waitText(page, 'Set up OnTask');
      assert.deepEqual(errors, []);
    } finally { await app.close(); }
  });

  /* ---------- 2. Seeded student workspace ---------- */
  const seeded = await launch({ seed: true });
  const { app, page, dataDir, errors } = seeded;
  try {
    await test('today: start-here, plan, week, review, progress and settings render', async () => {
      await waitText(page, 'An Inspector Calls');
      await shot(page, '04-today');
      await click(page, '[data-action="go"][data-view="week"]');
      await waitText(page, 'This week');
      await shot(page, '05-week');
      await click(page, '[data-action="go"][data-view="review"]');
      await waitText(page, 'Ready now');
      await shot(page, '06-review');
      await click(page, '[data-action="go"][data-view="progress"]');
      await waitText(page, 'Recent focus sessions');
      await waitText(page, 'Weekly self-check');
      await fill(page, '#weekly-note', 'My phone stayed in another room.');
      await click(page, 'form[data-form="weeklyCheck"] button[type="submit"]');
      await waitText(page, 'Weekly check saved');
      await shot(page, '07-progress');
      await click(page, '[data-action="go"][data-view="settings"]');
      await waitText(page, 'Light, dark or match this Mac');
      await shot(page, '08-settings');
      await click(page, '[data-action="go"][data-view="today"]');
      await waitText(page, 'Start here');
      assert.deepEqual(errors, []);
    });

    await test('task modal: learning loop tabs, step toggle, add card and edit lesson', async () => {
      await click(page, '[data-action="openTask"][data-task-id="task_eng"]');
      await page.waitForSelector('.task-modal');
      await click(page, '[data-action="setTaskTab"][data-tab="learn"]');
      await waitText(page, 'Practice with less help');
      await shot(page, '09-task-learn');
      await click(page, '[data-action="setTaskTab"][data-tab="practise"]');
      await waitText(page, 'Steps and time');
      await shot(page, '10-task-practise');
      const before = await page.locator('.step-item.is-done').count();
      await click(page, '.step-item:not(.is-done) .step-check');
      await page.waitForFunction((n) => document.querySelectorAll('.step-item.is-done').length === n + 1, before);
      await click(page, '[data-action="setTaskTab"][data-tab="recall"]');
      await waitText(page, 'Close the book');
      await shot(page, '11-task-recall');
      await click(page, '[data-action="addCardFromTask"]');
      await page.waitForSelector('#card-front');
      await fill(page, '#card-front', 'What is the Inspector a symbol of?');
      await fill(page, '#card-back', 'Social responsibility and the consequences of ignoring it.');
      await fill(page, '#card-reason', 'The Inspector speaks for everyone affected by the Birlings’ choices.');
      await click(page, 'form[data-form="cardEdit"] button[type="submit"]');
      await page.waitForSelector('.task-modal');
      await waitText(page, 'What is the Inspector a symbol of?');
      await click(page, '[data-action="setTaskTab"][data-tab="space"]');
      await waitText(page, 'Come back at 1, 3, 7, 16, 35 and 60 days');
      const stageLabel = await page.locator('.stage-dots').first().getAttribute('aria-label');
      assert.match(stageLabel, /of 6/, 'stage dots should say of 6, got ' + stageLabel);
      assert.equal(await page.locator('.stage-dots').first().locator('.stage-dot').count(), 6, 'stage dots should show six steps');
      const editButtons = await page.locator('.card-admin-row [data-action="editCardFromTask"]').count();
      const ownCards = await page.evaluate(async () => (await window.ontask.test.getDerived()).cards.filter(c => c.assignmentId === 'task_eng' && c.source === 'student').length);
      assert.equal(editButtons, ownCards, 'student should only see Edit on their own cards');
      await shot(page, '12-task-space');
      await click(page, '[data-action="closeModal"]');
      await page.waitForSelector('.task-modal', { state: 'detached' });
      assert.deepEqual(errors, []);
    });

    await test('classwork: submitting keeps the typed answer and Update submission does not erase it', async () => {
      await click(page, '[data-action="openTask"][data-task-id="task_eng"]');
      await page.waitForSelector('#work-text');
      const answer = 'My first paragraph about shared responsibility.';
      await fill(page, '#work-text', answer);
      await click(page, 'form[data-form="submitWork"] button[type="submit"]');
      await waitText(page, 'Work submitted');
      await page.waitForTimeout(400);
      assert.equal(await page.locator('#work-text').inputValue(), answer, 'answer should stay visible after submit');
      const updateBtn = page.locator('form[data-form="submitWork"] button[type="submit"]');
      assert.match(await updateBtn.innerText(), /Update submission/, 'submit button should become Update submission');
      await updateBtn.click();
      await page.waitForTimeout(500);
      assert.equal(await page.locator('#work-text').inputValue(), answer, 'Update submission should not erase the answer');
      await shot(page, '48-classwork-submitted');
      await click(page, '[data-action="closeModal"]');
      await page.waitForSelector('.task-modal', { state: 'detached' });
      assert.deepEqual(errors, []);
    });

    await test('active recall: show answer, rate again and good, mistakes list updates', async () => {
      await click(page, '[data-action="go"][data-view="review"]');
      await waitText(page, 'Ready now');
      await click(page, '[data-action="startReview"][data-mode="due"]');
      await page.waitForSelector('.review-modal');
      await shot(page, '13-review-front');
      await click(page, '[data-action="reviewShowAnswer"]');
      await waitText(page, 'How well did you remember?');
      await waitText(page, 'Why this is right');
      const reviewBody = await text(page);
      assert.match(reviewBody, /why this is right/i);
      const ratingTexts = await page.locator('.rating-btn small').allInnerTexts();
      assert.equal(ratingTexts.length, 4);
      assert.ok(ratingTexts[0].includes('min'), 'Again should show a short plain interval, got ' + ratingTexts[0]);
      assert.notEqual(ratingTexts[1], ratingTexts[2], 'Hard and Good should show different intervals');
      await shot(page, '14-review-answer');
      await click(page, '.rating-btn.is-again');
      await page.waitForTimeout(350);
      for (let i = 0; i < 24; i++) {
        if (await page.locator('.review-done').count()) break;
        const show = page.locator('[data-action="reviewShowAnswer"]');
        if (await show.count()) { await show.first().click(); await page.waitForTimeout(200); }
        const front = await page.locator('.review-front-small').innerText().catch(() => '');
        const btn = front.includes('symbol of') ? page.locator('.rating-btn.is-again') : page.locator('.rating-btn.is-good');
        if (await btn.count()) { await btn.first().click(); await page.waitForTimeout(350); }
      }
      await waitText(page, 'Review complete');
      await shot(page, '15-review-complete');
      await click(page, '[data-action="closeReview"]');
      await page.waitForSelector('.review-modal', { state: 'detached' });
      await waitText(page, 'Mistakes to fix');
      const body = await text(page);
      assert.match(body, /1 card to see again/);
      await shot(page, '16-review-mistakes');
      assert.deepEqual(errors, []);
    });

    await test('review: still confusing and three wrong answers flag a card for re-teaching', async () => {
      await click(page, '[data-action="go"][data-view="review"]');
      await waitText(page, 'All cards');
      const ids = await page.evaluate(async () => (await window.ontask.test.getDerived()).cards.map(c => c.id));
      assert.ok(ids.length >= 2, 'need at least two cards');
      await page.evaluate(async (id) => { await window.ontask.setCardConfusing(id, true); }, ids[0]);
      await page.evaluate(async (id) => { for (let i = 0; i < 3; i++) await window.ontask.reviewCard(id, 'again'); }, ids[1]);
      await waitText(page, 'Still confusing');
      await waitText(page, 'Needs re-teaching');
      await waitText(page, 'Worked example');
      const body = await text(page);
      assert.match(body, /Missed 3 times in a row/);
      assert.match(body, /I understand it now/);
      assert.match(body, /I have re-read the worked example/);
      await shot(page, '47-review-flags');
      await click(page, '[data-action="toggleConfusing"][data-set="0"]');
      await page.waitForFunction(() => !document.body.innerText.includes('card you marked as confusing'));
      await click(page, '[data-action="resolveReteach"][data-done="1"]');
      await page.waitForFunction(() => !document.body.innerText.includes('Needs re-teaching'));
      assert.deepEqual(errors, []);
    });

    await test('focus lock: blocked app closes, warning shows, help note saves', async () => {
      await click(page, '[data-action="go"][data-view="today"]');
      await click(page, '[data-action="openSessionSetup"]');
      await page.waitForSelector('form[data-form="sessionSetup"]');
      await shot(page, '17-session-setup');
      assert.ok(await page.locator('input[name="warmup"]').isChecked(), 'warm-up should be checked by default');
      await click(page, 'form[data-form="sessionSetup"] button[type="submit"]');
      await page.waitForSelector('.lock-screen', { timeout: 10000 });
      await page.waitForTimeout(500);
      if (await page.locator('.review-modal').count()) {
        await waitText(page, 'Warm-up');
        await shot(page, '45-warmup-review');
        await click(page, '[data-action="closeReview"]');
        await page.waitForSelector('.review-modal', { state: 'detached' });
      }
      await waitText(page, 'left in this sitting');
      await shot(page, '18-focus-lock');
      await page.evaluate(() => window.ontask.test.setFront({ name: 'Discord', bundleId: 'com.hnc.Discord', pid: 4242 }));
      await waitText(page, 'Discord is blocked');
      await shot(page, '19-focus-warning');
      const log = await page.evaluate(() => window.ontask.test.adapterLog());
      assert.ok(!log.some(x => x.action === 'terminate'), 'blocked app must stay open');
      assert.ok(log.some(x => x.action === 'focus'), 'OnTask should come back to the front');
      await click(page, '[data-action="lockOpenHelp"]');
      await page.waitForSelector('#help-text');
      await fill(page, '#help-text', 'I am stuck on how to explain the second quote.');
      await click(page, 'form[data-form="helpNote"] button[type="submit"]');
      await waitText(page, 'Saved. Your teacher will see this note');
      await shot(page, '20-lock-help');
      await click(page, '[data-action="closeLockDialog"]');
      await page.waitForSelector('.lock-dialog', { state: 'detached' });
      await click(page, '[data-action="lockOpenWeb"]');
      await page.waitForSelector('#study-web-url');
      await fill(page, '#study-web-url', 'not a url');
      await click(page, 'form[data-form="studyWeb"] button[type="submit"]');
      await waitText(page, 'That does not look like a web address');
      await fill(page, '#study-web-url', 'https://example.com');
      await click(page, 'form[data-form="studyWeb"] button[type="submit"]');
      await page.waitForSelector('webview', { timeout: 8000 });
      await page.evaluate(() => window.ontask.recordBlockedSite('youtube.com'));
      await waitText(page, 'youtube.com is blocked in Study web');
      assert.equal(await page.locator('webview').count(), 0, 'blocked page should replace the web view');
      await shot(page, '49-studyweb-blocked');
      await click(page, '[data-action="studyWebClose"]');
      await waitText(page, 'left in this sitting');
      assert.deepEqual(errors, []);
    });

    await test('focus lock: wrong code rejected, correct code opens recall, summary saves', async () => {
      await click(page, '[data-action="lockOpenHelp"]');
      await click(page, '[data-action="lockOpenUnlock"]');
      await page.waitForSelector('#unlock-code');
      await fill(page, '#unlock-code', 'WRONG-CODE-0000');
      await click(page, 'form[data-form="unlockSession"] button[type="submit"]');
      await waitText(page, 'That code is not correct');
      await shot(page, '21-lock-wrong-code');
      await fill(page, '#unlock-code', CODE);
      await click(page, 'form[data-form="unlockSession"] button[type="submit"]');
      await page.waitForSelector('.recall-screen', { timeout: 10000 });
      await shot(page, '22-recall');
      await fill(page, '#recall-note', 'The Inspector makes each Birling face their part in Eva’s death.');
      await fill(page, '#teach-back', 'Guilt is like a chain: one choice affects everyone after it.');
      await click(page, 'form[data-form="recall"] button[type="submit"]');
      await page.waitForSelector('.summary-page', { timeout: 10000 });
      await waitText(page, 'Focus score');
      await shot(page, '23-summary');
      const body = await text(page);
      assert.match(body, /The Inspector makes each Birling/);
      assert.match(body, /Guilt is like a chain/);
      assert.match(body, /next review/i);
      const dueNow = await page.evaluate(async () => (await window.ontask.test.getDerived()).dueCards.length);
      if (dueNow > 0) assert.match(body, /Next review\s+Due now/i, 'summary should say Due now when cards are due');
      assert.match(body, /one next step/i);
      assert.match(body, /you planned/i);
      assert.ok(!/lazy|bad|fail|shame/i.test(body), 'recap must not use shaming words');
      await click(page, '[data-action="goToday"]');
      await waitText(page, 'Start here');
      assert.deepEqual(errors, []);
    });

    await test('strict wait: code starts a countdown, cancel returns, wait ends in recall', async () => {
      await click(page, '[data-action="openSessionSetup"]');
      await page.waitForSelector('form[data-form="sessionSetup"]');
      await page.locator('input[name="strict"]').check();
      if (await page.locator('input[name="warmup"]').count()) await page.locator('input[name="warmup"]').uncheck();
      await click(page, 'form[data-form="sessionSetup"] button[type="submit"]');
      await page.waitForSelector('.lock-screen', { timeout: 10000 });
      await page.evaluate(() => window.ontask.test.advance(20));
      await page.waitForTimeout(400);
      await click(page, '[data-action="lockOpenHelp"]');
      await click(page, '[data-action="lockOpenUnlock"]');
      await fill(page, '#unlock-code', CODE);
      await click(page, 'form[data-form="unlockSession"] button[type="submit"]');
      await page.waitForSelector('.strict-screen', { timeout: 10000 });
      await shot(page, '24-strict-wait');
      await click(page, '[data-action="cancelEarlyExit"]');
      await page.waitForSelector('.lock-screen:not(.strict-screen)', { timeout: 10000 });
      await click(page, '[data-action="lockOpenHelp"]');
      await click(page, '[data-action="lockOpenUnlock"]');
      await fill(page, '#unlock-code', CODE);
      await click(page, 'form[data-form="unlockSession"] button[type="submit"]');
      await page.waitForSelector('.strict-screen', { timeout: 10000 });
      await page.evaluate(() => window.ontask.test.advance(61));
      await page.waitForSelector('.recall-screen', { timeout: 10000 });
      await fill(page, '#recall-note', 'I checked one quote and one explanation.');
      await fill(page, '#teach-back', 'I can explain the quote in my own words.');
      await click(page, 'form[data-form="recall"] button[type="submit"]');
      await page.waitForSelector('.summary-page', { timeout: 10000 });
      await click(page, '[data-action="goToday"]');
      await waitText(page, 'Start here');
      assert.deepEqual(errors, []);
    });

    await test('teacher: locked view, code unlock, marking with feedback and next revision', async () => {
      await click(page, '[data-action="go"][data-view="teacher"]');
      await waitText(page, 'Teacher view is locked');
      await shot(page, '25-teacher-locked');
      await fill(page, '#teacher-code', 'WRONG-CODE-0000');
      await click(page, 'form[data-form="unlockTeacher"] button[type="submit"]');
      await waitText(page, 'That code is not correct');
      await fill(page, '#teacher-code', CODE);
      await click(page, 'form[data-form="unlockTeacher"] button[type="submit"]');
      await waitText(page, 'Waiting to mark');
      await shot(page, '26-teacher');
      await click(page, '[data-action="selectTeacherAssignment"][data-task-id="task_bio"]');
      await waitText(page, 'Enzymes core practical');
      await click(page, '[data-action="selectTeacherStudent"]');
      await page.waitForSelector('form[data-form="mark"]');
      await page.locator('form[data-form="mark"]').scrollIntoViewIfNeeded();
      await page.waitForTimeout(200);
      await shot(page, '27-teacher-marking');
      await page.locator('form[data-form="mark"] input[name="mark"][value="needs_work"]').check();
      await fill(page, '#mark-feedback', 'Clear method and results. Link the conclusion to the active site.');
      await fill(page, '#mark-next', 'Add one sentence about why the enzyme denatured at pH 10.');
      await click(page, 'form[data-form="mark"] button[type="submit"]');
      await waitText(page, 'Marking saved');
      await shot(page, '28-teacher-marked');
      await click(page, '[data-action="lockTeacher"]');
      await waitText(page, 'Teacher view is locked');
      await click(page, '[data-action="go"][data-view="today"]');
      await click(page, '[data-action="openTask"][data-task-id="task_bio"]');
      await page.waitForSelector('.task-modal');
      await waitText(page, 'Needs another look');
      const body = await text(page);
      assert.match(body, /Clear method and results/);
      assert.match(body, /Add one sentence about why the enzyme denatured/);
      assert.match(body, /Next revision:/);
      await shot(page, '29-student-feedback');
      await click(page, '[data-action="closeModal"]');
      assert.deepEqual(errors, []);
    });

    await test('teacher: a new help request appears at once in an open Teacher view', async () => {
      await click(page, '[data-action="go"][data-view="teacher"]');
      await waitText(page, 'Teacher view is locked');
      await fill(page, '#teacher-code', CODE);
      await click(page, 'form[data-form="unlockTeacher"] button[type="submit"]');
      await waitText(page, 'Waiting to mark');
      await page.evaluate(async () => { await window.ontask.addHelpRequest({ assignmentId: 'task_eng', text: 'Live help note from the student.' }); });
      await waitText(page, 'Live help note from the student.');
      await click(page, '[data-action="lockTeacher"]');
      await waitText(page, 'Teacher view is locked');
      assert.deepEqual(errors, []);
    });

    await test('teacher: a new assignment is selected after saving', async () => {
      await click(page, '[data-action="go"][data-view="teacher"]');
      await waitText(page, 'Teacher view is locked');
      await fill(page, '#teacher-code', CODE);
      await click(page, 'form[data-form="unlockTeacher"] button[type="submit"]');
      await waitText(page, 'Waiting to mark');
      await click(page, '[data-action="addTeacherTask"]');
      await page.waitForSelector('#te-title');
      await fill(page, '#te-title', 'Macbeth ambition paragraph');
      await fill(page, '#te-subject', 'English Literature');
      await click(page, 'form[data-form="taskEdit"] button[type="submit"]');
      await page.waitForSelector('.task-modal');
      await waitText(page, 'Macbeth ambition paragraph');
      await click(page, '[data-action="closeModal"]');
      await page.waitForSelector('.task-modal', { state: 'detached' });
      await waitText(page, 'Macbeth ambition paragraph');
      await click(page, '[data-action="lockTeacher"]');
      await waitText(page, 'Teacher view is locked');
    });

    await test('tasks: a self task can be edited and deleted with a two-tap confirm', async () => {
      await click(page, '[data-action="go"][data-view="today"]');
      await click(page, '[data-action="addTask"]');
      await page.waitForSelector('#te-title');
      await fill(page, '#te-title', 'Revise chemistry equations');
      await fill(page, '#te-subject', 'Chemistry');
      await click(page, 'form[data-form="taskEdit"] button[type="submit"]');
      await waitText(page, 'Revise chemistry equations');
      await click(page, '[data-action="openTask"]:has-text("Revise chemistry equations")');
      await page.waitForSelector('.task-modal');
      await click(page, '[data-action="deleteTask"]');
      await waitText(page, 'Tap again to delete');
      await click(page, '[data-action="deleteTask"]');
      await page.waitForSelector('.task-modal', { state: 'detached' });
      const after = await text(page);
      assert.ok(!after.includes('Revise chemistry equations'), 'deleted task should disappear from Today');
    });

    await test('packs: class and work packs export and import through files', async () => {
      const dir = tmpDir('ontask-packs-');
      const classPath = path.join(dir, 'class.ontask');
      const workPath = path.join(dir, 'work.ontask');
      await page.evaluate(() => window.ontask.test.setTeacherUnlocked(true));
      const c = await page.evaluate((p) => window.ontask.test.exportPackTo('class', p), classPath);
      assert.equal(c.format, 'ontask-class');
      const w = await page.evaluate((p) => window.ontask.test.exportPackTo('work', p), workPath);
      assert.equal(w.format, 'ontask-work');
      const parsed = JSON.parse(fs.readFileSync(classPath, 'utf8'));
      assert.ok(parsed.assignments.length >= 4);
      assert.ok(parsed.returns.length >= 1);
      const back = await page.evaluate((p) => window.ontask.test.importPackFrom(p), classPath);
      assert.equal(back.summary.assignments, 0);
      assert.equal(back.summary.cards, 0);
      assert.equal(back.summary.alreadyImported, true);
      const workBack = await page.evaluate((p) => window.ontask.test.importPackFrom(p), workPath);
      assert.equal(workBack.summary.alreadyImported, true);
      await page.evaluate(() => window.ontask.test.setTeacherUnlocked(false));
    });

    await test('settings: dark mode, add blocked site, rules modal needs code', async () => {
      await click(page, '[data-action="go"][data-view="settings"]');
      await waitText(page, 'Light, dark or match this Mac');
      await click(page, '[data-action="setTheme"][data-theme="dark"]');
      await page.waitForFunction(() => document.documentElement.getAttribute('data-theme') === 'dark');
      await shot(page, '30-settings-dark');
      await fill(page, '#add-site', 'facebook.com');
      await click(page, 'form[data-form="addSite"] button[type="submit"]');
      await waitText(page, 'facebook.com');
      await click(page, '[data-action="openRules"]');
      await page.waitForSelector('form[data-form="rules"]');
      await shot(page, '31-rules-modal');
      await fill(page, '#rules-code', 'WRONG-CODE-0000');
      await click(page, 'form[data-form="rules"] button[type="submit"]');
      await waitText(page, 'That code is not correct');
      await fill(page, '#rules-code', CODE);
      await click(page, 'form[data-form="rules"] button[type="submit"]');
      await page.waitForSelector('form[data-form="rules"]', { state: 'detached' });
      const dbg = await page.evaluate(() => ({ title: (document.querySelector('.page-title') || {}).textContent, themes: Array.from(document.querySelectorAll('[data-action="setTheme"]')).map(x => x.dataset.theme + ':' + (x.offsetParent !== null)), modal: !!document.querySelector('.modal-backdrop') }));
      if (!dbg.themes.some(x => x.startsWith('light:true'))) { await shot(page, 'debug-settings'); throw new Error('settings view missing after rules save: ' + JSON.stringify(dbg)); }
      await click(page, '[data-action="go"][data-view="today"]');
      await page.waitForFunction(() => document.documentElement.getAttribute('data-theme') === 'dark');
      await shot(page, '32-today-dark');
      await click(page, '[data-action="go"][data-view="settings"]');
      await click(page, '[data-action="setTheme"][data-theme="light"]');
      await page.waitForFunction(() => document.documentElement.getAttribute('data-theme') === 'light');
      await click(page, '[data-action="go"][data-view="today"]');
      assert.deepEqual(errors, []);
    });

    await test('keyboard: Escape closes task modal, focus returns to opener', async () => {
      await click(page, '[data-action="openTask"][data-task-id="task_math"]');
      await page.waitForSelector('.task-modal');
      await page.keyboard.press('Escape');
      await page.waitForSelector('.task-modal', { state: 'detached' });
      const focused = await page.evaluate(() => document.activeElement && document.activeElement.getAttribute('data-task-id'));
      assert.equal(focused, 'task_math');
    });

    await test('responsive: 320 px has no horizontal overflow on every main screen', async () => {
      await page.waitForSelector('.toast', { state: 'detached', timeout: 6000 }).catch(() => {});
      await resize(app, 320, 700);
      await page.waitForTimeout(400);
      const views = ['today', 'week', 'review', 'progress', 'teacher', 'settings'];
      for (const v of views) {
        await click(page, '[data-action="go"][data-view="' + v + '"]');
        await page.waitForTimeout(300);
        await noHorizontalOverflow(page, '320/' + v);
        await noMobileNavOverlap(page, '320/' + v);
        if (v === 'today') {
          const heroBtn = await page.locator('.hero-actions .btn').first().boundingBox();
          const nav = await page.locator('.mobile-nav').boundingBox();
          assert.ok(heroBtn && nav && heroBtn.y + heroBtn.height <= nav.y - 8, 'Today focus CTA should be clear of the bottom nav at 320 px, got button ' + JSON.stringify(heroBtn) + ' nav ' + JSON.stringify(nav));
          const planTitle = await page.locator('.plan-title').first().boundingBox();
          assert.ok(planTitle && planTitle.height >= 44, 'plan title tap target should be at least 44 px, got ' + JSON.stringify(planTitle));
          await shot(page, '33-mobile-today');
        }
        if (v === 'week') await shot(page, '34-mobile-week');
        if (v === 'review') await shot(page, '35-mobile-review');
        if (v === 'progress') await shot(page, '36-mobile-progress');
        if (v === 'settings') await shot(page, '37-mobile-settings');
      }
      for (const v of ['lessons', 'planner']) {
        await click(page, '[data-action="go"][data-view="' + v + '"]');
        await page.waitForTimeout(350);
        await noHorizontalOverflow(page, '320/' + v);
        await noMobileNavOverlap(page, '320/' + v);
        await shot(page, v === 'lessons' ? '37b-mobile-lessons' : '37c-mobile-planner');
      }
      await click(page, '[data-action="go"][data-view="today"]');
      await click(page, '.hero-actions [data-action="openTask"]');
      await page.waitForSelector('.task-modal');
      await noHorizontalOverflow(page, '320/task-modal');
      await click(page, '[data-action="setTaskTab"][data-tab="practise"]');
      const stepCheck = await page.locator('.step-check').first().boundingBox();
      assert.ok(stepCheck && stepCheck.width >= 43.5 && stepCheck.height >= 43.5, 'step checkbox tap target should be at least 44 px, got ' + JSON.stringify(stepCheck));
      await shot(page, '38-mobile-task');
      await click(page, '[data-action="closeModal"]');
      await resize(app, 768, 900);
      await click(page, '[data-action="go"][data-view="week"]');
      await page.waitForTimeout(300);
      await noHorizontalOverflow(page, '768/week');
      await shot(page, '39-tablet-week');
      await resize(app, 1320, 880);
      await click(page, '[data-action="go"][data-view="today"]');
      assert.deepEqual(errors, []);
    });

    await test('responsive: 1920 px layout stays readable and centred', async () => {
      await resize(app, 1920, 1080);
      await page.waitForTimeout(400);
      await noHorizontalOverflow(page, '1920/today');
      const width = await page.evaluate(() => { const p = document.querySelector('.page'); return p ? p.getBoundingClientRect().width : 0; });
      assert.ok(width <= 1320, 'page should stay within max width, got ' + width);
      await shot(page, '40-wide-today');
      await resize(app, 1320, 880);
    });
  } finally {
    await app.close();
  }

  /* ---------- 3. Empty state on a fresh workspace ---------- */
  await test('empty workspace: Today, Week, Review and Progress show calm empty states', async () => {
    const dataDir = tmpDir('ontask-empty-');
    const { app: app2, page: page2, errors: errors2 } = await launch({ dataDir, selector: '.onboard' });
    try {
      await click(page2, '[data-action="onboardStart"]');
      const code = (await page2.locator('[data-testid="setup-code"]').innerText()).trim();
      await click(page2, '[data-action="onboardWritten"]');
      await fill(page2, '#ob-code', code);
      await fill(page2, '#ob-name', 'Shaurjesh');
      await fill(page2, '#ob-class', 'Year 11');
      await click(page2, 'form[data-form="onboard"] button[type="submit"]');
      await page2.waitForSelector('.app-shell', { timeout: 10000 });
      await waitText(page2, 'Add your own task');
      await shot(page2, '41-empty-today');
      await click(page2, '[data-action="go"][data-view="week"]');
      await waitText(page2, 'No tasks or reviews fall in this week');
      await click(page2, '[data-action="go"][data-view="review"]');
      await waitText(page2, 'No flashcards yet');
      await click(page2, '[data-action="go"][data-view="progress"]');
      await waitText(page2, 'By assignment');
      await waitText(page2, '0 min');
      await waitText(page2, 'No tasks yet.');
      assert.ok(await page2.locator('.progress-page [data-action="addTask"]').count() >= 1, 'empty Progress should offer Add task');
      await page2.evaluate(() => { const s = document.querySelector('.progress-main .section'); if (s) s.scrollIntoView({ block: 'start' }); });
      await page2.waitForTimeout(200);
      await shot(page2, '42-empty-progress');
      await click(page2, '[data-action="go"][data-view="teacher"]');
      await fill(page2, '#teacher-code', code);
      await click(page2, 'form[data-form="unlockTeacher"] button[type="submit"]');
      await waitText(page2, 'No assignments yet');
      await shot(page2, '43-empty-teacher');
      assert.deepEqual(errors2, []);
    } finally { await app2.close(); }
  });

  await test('practise and summary: equal time matches the plan; a new card is due now and counted once in Week', async () => {
    const { app: app3, page: page3, errors: errors3 } = await launch({ selector: '.onboard' });
    try {
      await click(page3, '[data-action="onboardStart"]');
      const code = (await page3.locator('[data-testid="setup-code"]').innerText()).trim();
      await click(page3, '[data-action="onboardWritten"]');
      await fill(page3, '#ob-code', code);
      await fill(page3, '#ob-name', 'Shaurjesh');
      await fill(page3, '#ob-class', 'Year 11');
      await click(page3, 'form[data-form="onboard"] button[type="submit"]');
      await page3.waitForSelector('.app-shell', { timeout: 10000 });
      const taskId = await page3.evaluate(async () => {
        const t = await window.ontask.saveAssignment({ title: 'Five minute task', estimateMin: 5 }, false);
        await window.ontask.addCard({ assignmentId: t.id, front: 'One question', back: 'One answer' });
        return t.id;
      });
      await click(page3, '[data-action="go"][data-view="week"]');
      await waitText(page3, 'card review');
      const reviews = await page3.locator('.week-col.is-today .week-item-review strong').allInnerTexts();
      assert.deepEqual(reviews, ['1 card review'], 'a new card with no due date should count once on Today in Week');
      await page3.evaluate(async (id) => { await window.ontask.startSession({ assignmentId: id, plannedMin: 5 }); }, taskId);
      await page3.waitForSelector('.lock-screen', { timeout: 10000 });
      await page3.evaluate(() => window.ontask.test.advance(300));
      await page3.waitForSelector('.recall-screen', { timeout: 10000 });
      await fill(page3, '#recall-note', 'One idea from the task.');
      await fill(page3, '#teach-back', 'I can say it in my own words.');
      await click(page3, 'form[data-form="recall"] button[type="submit"]');
      await page3.waitForSelector('.summary-page', { timeout: 10000 });
      const summaryText = await text(page3);
      assert.match(summaryText, /Next review\s+Due now/i, 'summary should say Due now when a new card is waiting');
      await click(page3, '[data-action="goToday"]');
      await click(page3, '[data-action="openTask"][data-task-id="' + taskId + '"]');
      await page3.waitForSelector('.task-modal');
      await click(page3, '[data-action="setTaskTab"][data-tab="practise"]');
      await waitText(page3, 'That matches your plan.');
      assert.deepEqual(errors3, []);
    } finally { await app3.close(); }
  });

  /* ---------- 4. Lesson Lock ---------- */
  const LessonCore = require(path.join(ROOT, 'src', 'core', 'lesson'));
  async function lessonCurrent(pg) {
    const snap = await pg.evaluate(async () => await window.ontask.getSnapshot());
    const p = snap.activeLesson;
    if (!p || !p.lesson || !p.view) return null;
    const st = p.view.stage, sess = p.session || {};
    let q = null;
    if (sess.retry && sess.retry.question) q = sess.retry.question;
    else if (st === 'question' || st === 'final') q = st === 'final' ? p.lesson.finalCheck : (((p.lesson.steps || [])[sess.stepIndex] || {}).question || null);
    const pp = p.view.pastPaper || null;
    return { stage: st, stepNumber: p.view.stepNumber, totalSteps: p.view.totalSteps, pathNumber: p.view.pathNumber, pathTotal: p.view.pathTotal, tries: p.view.tries, q: q ? { type: q.type, answer: LessonCore.displayAnswer(LessonCore.normalizeQuestion(q)), options: q.options || [], answerIndex: Number(q.answer) || 0 } : null,
      pastPaper: pp ? { total: pp.total, index: pp.index, number: pp.number, attempted: !!pp.attempted, current: pp.current ? { questionType: pp.current.questionType, marks: pp.current.marks, real: !!pp.current.real, sourceLabel: pp.current.sourceLabel, prompt: pp.current.prompt } : null } : null };
  }
  async function answerLessonQuestion(pg, q, mode) {
    if (q.type === 'choice') {
      const n = q.options.length || 2;
      const idx = mode === 'wrong' ? (q.answerIndex + 1) % n : q.answerIndex;
      await pg.locator('.ll-choice').nth(idx).click();
    } else {
      const val = mode === 'wrong' ? (q.type === 'numeric' ? '999999' : 'zzzz completely wrong') : q.answer;
      await pg.locator('#lesson-answer').fill(String(val));
    }
    await pg.locator('form[data-form="lessonAnswer"] button[type="submit"]').click();
    await pg.waitForSelector('.ll-feedback', { timeout: 8000 });
    await pg.waitForTimeout(200);
  }
  async function submitPastPaperAttempt(pg) {
    const snap = await pg.evaluate(async () => await window.ontask.getSnapshot());
    const p = snap.activeLesson, cur = p.view.pastPaper || {};
    if (cur.attempted) return;
    const isNumeric = cur.current && cur.current.questionType === 'numeric';
    await click(pg, '.pp-card [data-action="whiteboardOpen"][data-mode="type"]');
    await pg.waitForSelector('#wb-typed', { timeout: 8000 });
    await fill(pg, '#wb-typed', isNumeric ? '0' : 'This is my answer for this past paper question.');
    await click(pg, '#whiteboard-dynamic button[type="submit"]');
    await pg.waitForSelector('[data-wb-result]', { timeout: 12000 });
    await click(pg, '.wb-panel [data-action="whiteboardClose"]');
    await pg.waitForTimeout(200);
  }
  async function finishLessonFlow(pg) {
    let guard = 0;
    while (guard++ < 140) {
      const cur = await lessonCurrent(pg);
      if (!cur) throw new Error('lesson ended unexpectedly');
      if (cur.stage === 'done') return;
      if (cur.stage === 'teach' || cur.stage === 'recap') { await click(pg, '[data-action="lessonAdvance"]'); continue; }
      if (cur.stage === 'question' || cur.stage === 'final') { await answerLessonQuestion(pg, cur.q, 'right'); continue; }
      if (cur.stage === 'feedback' || cur.stage === 'finalFeedback') { await click(pg, '[data-action="lessonAdvance"]'); continue; }
      if (cur.stage === 'pastpaper') {
        if (!cur.pastPaper || !cur.pastPaper.attempted) { await submitPastPaperAttempt(pg); continue; }
        await click(pg, '.pp-card [data-action="lessonAdvance"]');
        await pg.waitForTimeout(150);
        continue;
      }
      throw new Error('unexpected lesson stage: ' + cur.stage);
    }
    throw new Error('lesson did not reach done');
  }

  await test('lesson lock: start from Lessons, Freebuff allowed, other apps blocked, wrong answer re-teaches, finish unlocks and saves', async () => {
    const { app: lApp, page: lPage, errors: lErrors } = await launch({ seed: true });
    try {
      await waitText(lPage, 'An Inspector Calls');
      await click(lPage, '[data-action="go"][data-view="lessons"]');
      await waitText(lPage, 'Lesson library');
      await waitText(lPage, 'built-in lessons work offline');
      assert.equal((await lPage.locator('.level-option.is-active').innerText()).trim(), 'GCSE', 'level picker should default to GCSE');
      const libraryCards = await lPage.locator('.lesson-card').count();
      assert.ok(libraryCards >= 29, 'library should show at least 29 built-in lessons, got ' + libraryCards);
      await shot(lPage, '65-lessons-library');
      await fill(lPage, '#lesson-topic', 'GCSE chemistry moles');
      await click(lPage, 'form[data-form="startLesson"] button[type="submit"]');
      await lPage.waitForSelector('.lesson-lock', { timeout: 10000 });
      await waitText(lPage, 'Question 1 of');
      await waitText(lPage, '20–30 min expected');
      await waitText(lPage, 'Worked example');
      assert.equal(await lPage.locator('.lesson-lock').count(), 1);
      assert.ok(await lPage.evaluate(() => document.body.classList.contains('lock-active')), 'whole app should be in lock mode');
      assert.match(await lPage.locator('.ll-subject').innerText(), /GCSE/);
      await shot(lPage, '66-lesson-teach');
      // Only OnTask and Freebuff are allowed. Freebuff stays open and in front; Notes (a study app) is blocked, not closed.
      await lPage.evaluate(() => window.ontask.test.setFront({ name: 'Freebuff', bundleId: 'com.freebuff.app', pid: 7001 }));
      await lPage.waitForTimeout(350);
      const freeSnap = await lPage.evaluate(async () => await window.ontask.getSnapshot());
      assert.equal(freeSnap.flags.warning, null, 'Freebuff should not raise a warning during a lesson');
      await lPage.evaluate(() => window.ontask.test.setFront({ name: 'Notes', bundleId: 'com.apple.Notes', pid: 7002 }));
      await waitText(lPage, 'Notes is blocked during this lesson');
      const lockLog = await lPage.evaluate(() => window.ontask.test.adapterLog());
      assert.ok(!lockLog.some(x => x.action === 'terminate'), 'no app should be closed during a lesson');
      assert.ok(lockLog.some(x => x.action === 'focus'), 'OnTask should return to the front');
      await shot(lPage, '67-lesson-blocked-warning');
      // Escape never leaves a lesson, and there is no self-report button.
      await lPage.keyboard.press('Escape');
      assert.equal(await lPage.locator('.lesson-lock').count(), 1, 'Escape must not leave the lesson lock');
      assert.ok(!/i got it right/i.test(await text(lPage)), 'there must be no self-report button');
      // Teach -> question, then answer wrong to trigger the re-teach
      await click(lPage, '[data-action="lessonAdvance"]');
      await lPage.waitForSelector('.ll-answer-form');
      const curQ = await lessonCurrent(lPage);
      assert.equal(curQ.stage, 'question');
      await shot(lPage, '68-lesson-question');
      await answerLessonQuestion(lPage, curQ.q, 'wrong');
      await lPage.waitForSelector('.ll-feedback.is-wrong');
      const fbText = await text(lPage);
      assert.match(fbText, /another way/i, 'wrong answer should re-teach a different way');
      assert.match(fbText, /Re-teach this exact step/i);
      assert.match(fbText, /goes back to this exact step/i);
      const fbState = await lPage.evaluate(async () => (await window.ontask.getSnapshot()).activeLesson.view.lastFeedback);
      assert.equal(fbState.correct, false);
      assert.equal(fbState.revealed, false, 'answer must stay hidden on the first wrong try');
      await shot(lPage, '69-lesson-reteach');
      await click(lPage, '[data-action="lessonAdvance"]');
      const afterWrong = await lessonCurrent(lPage);
      if (afterWrong && afterWrong.stage === 'teach') {
        await waitText(lPage, 'Go back to the explanation');
        await lPage.waitForSelector('.ll-teach');
        await click(lPage, '[data-action="lessonAdvance"]');
      }
      await lPage.waitForSelector('.ll-answer-form');
      await waitText(lPage, 'Let us try it a different way');
      await waitText(lPage, 'attempt 2 of 3');
      const retryQ = await lessonCurrent(lPage);
      await answerLessonQuestion(lPage, retryQ.q, 'right');
      await lPage.waitForSelector('.ll-feedback.is-correct');
      await waitText(lPage, 'Why this is right');
      await finishLessonFlow(lPage);
      await lPage.waitForSelector('.ll-done');
      await waitText(lPage, 'You did it. Lesson complete.');
      assert.ok(curQ.pathTotal > curQ.totalSteps, 'the progress path adds the past paper questions after the mastery questions');
      const doneSnap = await lPage.evaluate(async () => await window.ontask.getSnapshot());
      const donePathTotal = doneSnap.activeLesson.view.pathTotal;
      assert.ok(donePathTotal >= 20 + 8, 'mastery path includes 20 correct answers and 8 past-paper questions, got ' + donePathTotal);
      await waitText(lPage, 'Question ' + donePathTotal + ' of ' + donePathTotal);
      await shot(lPage, '70-lesson-celebration');
      assert.equal(doneSnap.activeLesson.view.stage, 'done');
      await click(lPage, '[data-action="lessonFinish"]');
      await lPage.waitForSelector('.lessons-page', { timeout: 10000 });
      await waitText(lPage, 'Lesson complete');
      await waitText(lPage, 'right first try');
      assert.ok(!(await lPage.evaluate(() => document.body.classList.contains('lock-active'))), 'lock should release after finishing');
      const after = await lPage.evaluate(async () => await window.ontask.getSnapshot());
      assert.equal(after.data.lessonSessions.length, 1);
      assert.equal(after.data.lessonSessions[0].completed, true);
      assert.equal(after.data.lessonSessions[0].lessonId, 'science-chemistry-moles-gcse');
      const lrec = after.data.lessonSessions[0];
      assert.ok(lrec.firstTryCorrect <= lrec.totalQuestions - 1, 'the one wrong first answer is not counted as right first try');
      assert.ok(lrec.mastery.credited >= 20, 'mastery needs 20 credited correct answers');
      assert.equal(lrec.mastery.queuePending, 0, 'queued skill recovered with two right answers');
      assert.equal(lrec.mastery.met, true);
      await shot(lPage, '71-lesson-summary');
      // Level picker + early end needs the unlock code
      await click(lPage, '.level-option[data-level="KS3"]');
      await click(lPage, '.lesson-example[data-topic="fractions"]');
      await lPage.waitForSelector('.lesson-lock', { timeout: 10000 });
      await waitText(lPage, 'KS3');
      await click(lPage, '.ll-end-link');
      await lPage.waitForSelector('.lock-dialog');
      await click(lPage, '[data-action="lockOpenUnlock"]');
      await lPage.waitForSelector('#unlock-code');
      await fill(lPage, '#unlock-code', 'WRONG-CODE-0000');
      await click(lPage, 'form[data-form="unlockSession"] button[type="submit"]');
      await waitText(lPage, 'That code is not correct');
      await fill(lPage, '#unlock-code', CODE);
      await click(lPage, 'form[data-form="unlockSession"] button[type="submit"]');
      await lPage.waitForSelector('.lessons-page', { timeout: 10000 });
      await waitText(lPage, 'Lesson ended early');
      const afterEarly = await lPage.evaluate(async () => await window.ontask.getSnapshot());
      assert.equal(afterEarly.data.lessonSessions.length, 2);
      assert.equal(afterEarly.data.lessonSessions[1].endReason, 'unlocked');
      assert.equal(afterEarly.data.lessonSessions[1].completed, false);
      await shot(lPage, '72-lesson-early-end');
      assert.deepEqual(lErrors, []);
    } finally { await lApp.close(); }
  });

  await test('teacher: create a class lesson, run it as a student, and carry it in a class pack', async () => {
    const { app: lApp, page: lPage, errors: lErrors } = await launch({ seed: true });
    try {
      await waitText(lPage, 'An Inspector Calls');
      await click(lPage, '[data-action="go"][data-view="teacher"]');
      await waitText(lPage, 'Teacher view is locked');
      await fill(lPage, '#teacher-code', CODE);
      await click(lPage, 'form[data-form="unlockTeacher"] button[type="submit"]');
      await waitText(lPage, 'Class lessons');
      await click(lPage, '[data-action="newLesson"]');
      await lPage.waitForSelector('#le-title');
      await fill(lPage, '#le-title', 'Water cycle basics');
      await fill(lPage, '#le-subject', 'Geography');
      await lPage.locator('#le-level').selectOption('KS3');
      await fill(lPage, '#le-summary', 'Learn evaporation and condensation in the water cycle.');
      await fill(lPage, '#le-keywords', 'water cycle, evaporation, condensation');
      await fill(lPage, '#le-recap', 'Evaporation turns liquid water into vapour.\nCondensation turns vapour back into droplets.');
      await fill(lPage, 'input[name="stepTitle0"]', 'Evaporation');
      await fill(lPage, 'textarea[name="stepTeach0"]', 'The Sun heats liquid water in seas, lakes and rivers. Some water turns into water vapour and rises into the air.');
      await fill(lPage, 'textarea[name="stepExample0"]', 'A puddle disappears on a warm day. The water has evaporated into the air.');
      await fill(lPage, 'textarea[name="stepPrompt0"]', 'What gas is water vapour?');
      await fill(lPage, 'textarea[name="stepData0"]', 'water vapour\nwater vapor');
      await fill(lPage, 'input[name="stepWhy0"]', 'Water vapour is water as a gas.');
      await fill(lPage, 'input[name="stepReteach0"]', 'Liquid water becomes a gas called water vapour.');
      await fill(lPage, '#le-final-prompt', 'What process turns water vapour into liquid droplets?');
      await lPage.locator('#le-final-type').selectOption('choice');
      await fill(lPage, '#le-final-data', '*Condensation\nEvaporation\nPrecipitation');
      await fill(lPage, '#le-final-why', 'Cooling vapour condenses into droplets.');
      await fill(lPage, '#le-final-reteach', 'Clouds are tiny liquid droplets, so look for gas turning into liquid.');
      await shot(lPage, '74-lesson-editor');
      await click(lPage, 'form[data-form="lessonEdit"] button[type="submit"]');
      await lPage.waitForSelector('.modal-backdrop', { state: 'detached', timeout: 10000 });
      await waitText(lPage, 'Water cycle basics');
      await shot(lPage, '73-teacher-class-lessons');
      const dir = tmpDir('ontask-lesson-pack-');
      const packPath = path.join(dir, 'class-lessons.ontask');
      await lPage.evaluate((p) => window.ontask.test.exportPackTo('class', p), packPath);
      const pack = JSON.parse(fs.readFileSync(packPath, 'utf8'));
      assert.equal(pack.format, 'ontask-class');
      assert.ok(pack.lessons.some(l => l.title === 'Water cycle basics' && l.level === 'KS3'), 'class pack should include the class lesson');
      await click(lPage, '[data-action="lockTeacher"]');
      await click(lPage, '[data-action="go"][data-view="lessons"]');
      await waitText(lPage, 'Water cycle basics');
      await waitText(lPage, 'Class lesson');
      await click(lPage, '.lesson-card:has-text("Water cycle basics")');
      await lPage.waitForSelector('.lesson-lock', { timeout: 10000 });
      await waitText(lPage, 'Question 1 of');
      await click(lPage, '[data-action="lessonAdvance"]');
      await lPage.waitForSelector('.ll-answer-form');
      await fill(lPage, '#lesson-answer', 'water vapour');
      await click(lPage, 'form[data-form="lessonAnswer"] button[type="submit"]');
      await lPage.waitForSelector('.ll-feedback.is-correct');
      await finishLessonFlow(lPage);
      await lPage.waitForSelector('.ll-done');
      await click(lPage, '[data-action="lessonFinish"]');
      await lPage.waitForSelector('.lessons-page', { timeout: 10000 });
      const hist = await lPage.evaluate(async () => (await window.ontask.getSnapshot()).data.lessonSessions);
      assert.equal(hist.length, 1);
      assert.equal(hist[0].title, 'Water cycle basics');
      assert.equal(hist[0].completed, true);
      assert.deepEqual(lErrors, []);
    } finally { await lApp.close(); }
  });

  await test('lesson browser: matches bank lessons, generates a new topic, keeps the lock with Freebuff, and imports a lesson JSON', async () => {
    const { app: bApp, page: bPage, dataDir: bDir, errors: bErrors } = await launch({ seed: true });
    try {
      await bPage.waitForSelector('.app-shell');
      await click(bPage, '[data-action="go"][data-view="lessons"]');
      await waitText(bPage, 'built-in lessons work offline');
      await waitText(bPage, 'across 18 subjects plus FSMQ Additional Maths');
      const libraryCards = await bPage.locator('.lesson-card').count();
      assert.ok(libraryCards >= 150, 'library should show at least 150 built-in lessons, got ' + libraryCards);
      assert.ok(await bPage.locator('[data-action="importLessonFile"]').first().isVisible(), 'Import lesson button should be visible');
      // Live browser shows matching bank lessons with subject and level labels
      await fill(bPage, '#lesson-topic', 'GCSE history Cold War');
      await bPage.waitForSelector('.lesson-results .lesson-card', { timeout: 8000 });
      const resText = await bPage.locator('.lesson-results').innerText();
      assert.match(resText, /matching lesson/i, 'browser should say how many lessons match');
      assert.match(resText, /History/, 'browser results should show subject label');
      assert.match(resText, /GCSE/, 'browser results should show level label');
      await shot(bPage, '75-lesson-browser-search');
      // Topic not in the bank offers a generated lesson with an honest label
      await fill(bPage, '#lesson-topic', 'underwater basket weaving');
      await bPage.waitForSelector('.lesson-gen-card', { timeout: 8000 });
      await waitText(bPage, 'No bank lesson matches');
      const genText = await bPage.locator('.lesson-gen-card').innerText();
      assert.match(genText, /Generate a new lesson on this topic/i);
      assert.match(genText, /Study frame/i);
      assert.match(genText, /No subject or curated facts/i, 'generator card should state the offline limit');
      await shot(bPage, '76-lesson-browser-generate');
      await click(bPage, '.lesson-gen-card');
      await bPage.waitForSelector('.lesson-lock', { timeout: 10000 });
      await waitText(bPage, 'Underwater basket weaving');
      await waitText(bPage, 'Generated');
      await waitText(bPage, 'No subject or curated facts');
      await bPage.waitForSelector('.ll-gen-note', { timeout: 8000 });
      let snap = await bPage.evaluate(async () => await window.ontask.getSnapshot());
      assert.equal(snap.flags.phase, 'locked');
      assert.equal(snap.flags.lessonActive, true);
      assert.equal(snap.activeLesson.lesson.source, 'generated');
      assert.equal(snap.activeLesson.view.source, 'generated');
      assert.match(snap.activeLesson.view.generator, /^study-frame:/);
      assert.ok(snap.activeLesson.view.accuracyNote.length > 20);
      assert.ok(snap.data.customLessons.some(l => l.id === snap.activeLesson.lesson.id && l.source === 'generated'), 'generated lesson should be saved in state');
      await shot(bPage, '77-generated-lesson');
      // Freebuff stays allowed and opening it does not end the lesson
      await bPage.evaluate(() => window.ontask.test.setFront({ name: 'Freebuff', bundleId: 'com.freebuff.app', pid: 7101 }));
      await bPage.waitForTimeout(500);
      assert.ok(await bPage.locator('.lesson-lock').isVisible(), 'lesson lock should stay after Freebuff opens');
      snap = await bPage.evaluate(async () => await window.ontask.getSnapshot());
      assert.equal(snap.flags.phase, 'locked');
      assert.equal(snap.flags.lessonActive, true);
      // End the generated lesson with the unlock code
      await click(bPage, '.ll-end-link');
      await bPage.waitForSelector('.lock-dialog');
      await click(bPage, '[data-action="lockOpenUnlock"]');
      await bPage.waitForSelector('#unlock-code');
      await fill(bPage, '#unlock-code', CODE);
      await click(bPage, 'form[data-form="unlockSession"] button[type="submit"]');
      await bPage.waitForSelector('.lessons-page', { timeout: 10000 });
      await waitText(bPage, 'Lesson ended early');
      const hist = await bPage.evaluate(async () => (await window.ontask.getSnapshot()).data.lessonSessions);
      assert.equal(hist.length, 1);
      assert.equal(hist[0].title, 'Topic study: Underwater basket weaving');
      assert.equal(hist[0].endReason, 'unlocked');
      // Import a lesson JSON through the app hook and run it from the library
      const importPath = path.join(bDir, 'imported-lesson.json');
      fs.writeFileSync(importPath, JSON.stringify({
        format: 'ontask-lesson',
        lesson: {
          title: 'Imported Roman Roads', subject: 'History', level: 'KS3', category: 'history',
          summary: 'How Roman roads helped the empire move troops and trade.', keywords: ['romans', 'roads'],
          steps: [{
            title: 'Why build roads?', teach: 'Roman roads were straight, well drained and built by soldiers so troops could march quickly and trade could move safely.',
            example: 'Watling Street ran from Dover towards London and the west, helping the Romans control Britain.',
            question: { type: 'typed', prompt: 'Which Roman road ran from Dover towards London and the west?', answer: 'Watling Street', why: 'Watling Street was a major Roman road in Britain.', reteach: 'Its name starts with W and is one of the most famous Roman roads in Britain.' }
          }],
          recap: { points: ['Roman roads were straight and well drained.', 'Watling Street was a major Roman road in Britain.'] },
          finalCheck: { type: 'choice', prompt: 'Why did the Romans build roads?', options: ['To help troops move quickly and trade', 'To store grain', 'To make rivers flow faster'], answer: 0, why: 'Roads helped troops and trade move safely.', reteach: 'Think about soldiers marching and goods travelling.' }
        }
      }));
      const impRes = await bPage.evaluate((p) => window.ontask.test.importLessonFrom(p), importPath);
      assert.ok(impRes && impRes.lesson && impRes.lesson.lessonId, 'import should return the new lesson');
      await bPage.waitForSelector('.lesson-card:has-text("Imported Roman Roads")', { timeout: 10000 });
      await waitText(bPage, 'Imported');
      await click(bPage, '.lesson-card:has-text("Imported Roman Roads")');
      await bPage.waitForSelector('.lesson-lock', { timeout: 10000 });
      await waitText(bPage, 'Question 1 of');
      await finishLessonFlow(bPage);
      await bPage.waitForSelector('.ll-done');
      await click(bPage, '[data-action="lessonFinish"]');
      await bPage.waitForSelector('.lessons-page', { timeout: 10000 });
      const hist2 = await bPage.evaluate(async () => (await window.ontask.getSnapshot()).data.lessonSessions);
      assert.equal(hist2.length, 2);
      const importedRecord = hist2.find(r => r.title === 'Imported Roman Roads');
      assert.ok(importedRecord, 'imported lesson should be saved in history');
      assert.equal(importedRecord.completed, true);
      assert.deepEqual(bErrors, []);
    } finally { await bApp.close(); }
  });

  await test('subject lessons: History, Spanish and Geography lessons run end to end from the browser', async () => {
    const { app: sApp, page: sPage, errors: sErrors } = await launch({ seed: true });
    try {
      await sPage.waitForSelector('.app-shell');
      await click(sPage, '[data-action="go"][data-view="lessons"]');
      await waitText(sPage, 'built-in lessons work offline');
      const runs = [
        { topic: 'GCSE history Cold War', subject: 'History', shot: '78-lesson-history' },
        { topic: 'Spanish preterite', subject: 'Spanish', shot: '79-lesson-spanish' },
        { topic: 'GCSE geography rivers', subject: 'Geography', shot: '80-lesson-geography' }
      ];
      for (const run of runs) {
        await fill(sPage, '#lesson-topic', run.topic);
        await sPage.waitForSelector('.lesson-results .lesson-card', { timeout: 8000 });
        const firstCard = sPage.locator('.lesson-results .lesson-card').first();
        const cardText = await firstCard.innerText();
        assert.match(cardText, new RegExp(run.subject), run.topic + ' first match should be ' + run.subject);
        await firstCard.click();
        await sPage.waitForSelector('.lesson-lock', { timeout: 10000 });
        await waitText(sPage, run.subject);
        await waitText(sPage, 'Worked example');
        await shot(sPage, run.shot);
        await finishLessonFlow(sPage);
        await sPage.waitForSelector('.ll-done');
        await click(sPage, '[data-action="lessonFinish"]');
        await sPage.waitForSelector('.lessons-page', { timeout: 10000 });
      }
      const hist = await sPage.evaluate(async () => (await window.ontask.getSnapshot()).data.lessonSessions);
      assert.equal(hist.length, 3);
      assert.ok(hist.every(r => r.completed), 'all three subject lessons should complete');
      assert.deepEqual(sErrors, []);
    } finally { await sApp.close(); }
  });

  async function askLesson(pg, q) {
    await fill(pg, '#lesson-ask', q);
    await click(pg, 'form[data-form="lessonAsk"] button[type="submit"]');
    await pg.waitForSelector('#ll-ask-result .ll-ask-card', { timeout: 5000 });
    await pg.waitForTimeout(150);
    return await pg.locator('#ll-ask-result').innerText();
  }

  await test('olympiad hub: four tracks, progress, ordered units and topics, general library excludes olympiad', async () => {
    const { app, page, errors } = await launch({ seed: true });
    try {
      await page.waitForSelector('.app-shell');
      await click(page, '[data-action="go"][data-view="olympiad"]');
      await waitText(page, 'Olympiad hub');
      assert.equal(await page.locator('.oly-track-card').count(), 4, 'hub should show four track cards');
      const hubText = await text(page);
      for (const s of ['IMO', 'IChO', 'BIO', 'BBO', 'Number theory', 'Prerequisite:', '0 / 58 lessons complete', 'STUDY TODAY', 'NEAREST MOCK PAPER', 'Timed IMO mock papers', '112 planned hours before BMO2 (25 Jan 2028)', 'Missed rubric rows saved for later', 'No missed proof rubric rows saved yet']) assert.ok(hubText.includes(s), 'hub missing: ' + s);
      assert.equal(await page.locator('.oly-topic').count(), 52, 'IMO track should list 52 ordered topics (36 core + 6 Shortlist proof bands + 4 extra Shortlist + 6 handout lessons)');
      assert.equal(await page.locator('.oly-hard').count(), 6, 'IMO track should list one hard set per unit');
      assert.equal(await page.locator('.oly-mock-card').count(), 4, 'IMO track should list 4 mock papers');
      await shot(page, '81-olympiad-hub');
      await click(page, '.oly-track-card[data-track="icho"]');
      await waitText(page, 'Stoichiometry and analytical calculations');
      assert.equal(await page.locator('.oly-topic').count(), 80, 'IChO track should list 80 topics (36 core + 4 UKChO Round 1 + 40 prep lessons)');
      assert.equal(await page.locator('.oly-hard').count(), 6, 'IChO track should list 6 hard sets');
      assert.equal(await page.locator('.oly-mock-card').count(), 4, 'IChO track should list 4 mock papers');
      assert.match(await text(page), /Titration|titration/);
      await click(page, '.oly-track-card[data-track="bio"]');
      await waitText(page, 'Programming foundations');
      assert.equal(await page.locator('.oly-topic').count(), 36, 'BIO track should list 36 topics');
      assert.equal(await page.locator('.oly-hard').count(), 6, 'BIO track should list 6 hard sets');
      assert.equal(await page.locator('.oly-mock-card').count(), 4, 'BIO track should list 4 mock papers');
      assert.ok((await page.locator('.oly-quick-row').innerText()).includes('number bases'), 'BIO hub should offer BIO generator practice');
      assert.match(await text(page), /Python|C\+\+/);
      await click(page, '.oly-track-card[data-track="bbo"]');
      await waitText(page, 'Cell biology and biochemistry');
      assert.equal(await page.locator('.oly-topic').count(), 24, 'BBO track should list 24 real sample-paper and depth lessons');
      assert.equal(await page.locator('.oly-hard').count(), 0, 'BBO track has no hard sets');
      assert.equal(await page.locator('.oly-mock-card').count(), 0, 'BBO track has no auto-marked mock papers');
      assert.equal(await page.locator('.oly-quick').count(), 0, 'BBO track does not offer a random generator');
      await waitText(page, 'BBO 2027 runs 15–25 January 2027');
      await waitText(page, '32 real official BBO sample questions');
      assert.match(await text(page), /official BBO sample paper|official BBO <strong>sample paper<\/strong>/i);
      await click(page, '[data-action="go"][data-view="lessons"]');
      await waitText(page, 'Lesson library');
      await waitText(page, '210 olympiad lessons');
      const libCards = await page.locator('.lesson-card').count();
      assert.equal(libCards, 1386, 'general library should exclude the 210 olympiad lessons and include the Spanish (80, 60 core + 20 Quizlet vocabulary decks), Physics (107), Chemistry (114), Biology (126), FSMQ (128), Geography (147), English (142), Maths (128), Computer Science (128) and Design and Technology (112) courses, got ' + libCards);
      await fill(page, '#lesson-topic', 'IMO modular arithmetic');
      await page.waitForSelector('.lesson-results .lesson-card', { timeout: 8000 });
      const resultBadges = await page.locator('.lesson-results .lesson-card-source.is-olympiad').allInnerTexts();
      assert.ok(resultBadges.length >= 2, 'search results should include olympiad lessons with track badges');
      assert.ok(resultBadges.includes('IMO'), 'search results should include an IMO track badge, got ' + resultBadges.join(', '));
      const resultTitles = await page.locator('.lesson-results .lesson-card-title').allInnerTexts();
      assert.ok(resultTitles.some(t => /Modular arithmetic/i.test(t)), 'search results should include the IMO modular arithmetic lesson');
      assert.deepEqual(errors, []);
    } finally { await app.close(); }
  });

  await test('olympiad source links: IMO proof, UKChO and BBO source URLs are real external-link anchors with exact URL', async () => {
    const cases = [
      { id: 'imo-sl-p1', url: 'https://www.imo-official.org/problems/IMO2024SL.pdf', textUrl: 'https://www.imo-official.org/problems/IMO2024SL.pdf' },
      { id: 'ukcho-r1-bronze', url: 'https://edu.rsc.org/uk-chemistry-olympiad/chemistry-olympiad-past-papers/1641.article', textUrl: 'https://edu.rsc.org/download?ac=533932' },
      { id: 'bbo-cell-membrane', url: 'https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf', textUrl: 'https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf' }
    ];
    for (const c of cases) {
      const { app, page, errors } = await launch({ seed: true });
      try {
        await page.waitForSelector('.app-shell');
        await page.evaluate((id) => window.ontask.startLesson({ lessonId: id }), c.id);
        await page.waitForSelector('.lesson-lock .ll-source a.source-link', { timeout: 12000 });
        const anchor = page.locator('.lesson-lock .ll-source a.source-link').first();
        assert.equal(await anchor.getAttribute('href'), c.url, c.id + ' source anchor exact href');
        assert.equal(await anchor.getAttribute('data-url'), c.url, c.id + ' source anchor exact data-url');
        assert.equal(await anchor.getAttribute('data-action'), 'openExternalLink', c.id + ' uses the safe external-link action');
        assert.equal((await anchor.innerText()).trim(), c.url, c.id + ' source URL stays visible as text');
        const textHrefs = await page.locator('.lesson-lock .ll-teach-text a.source-link, .lesson-lock .ll-example a.source-link').evaluateAll(els => els.map(e => e.getAttribute('href')));
        assert.ok(textHrefs.includes(c.textUrl), c.id + ' lesson text has an anchor for ' + c.textUrl + ', got ' + JSON.stringify(textHrefs));
        const textUrls = await page.locator('.lesson-lock .ll-teach-text a.source-link').allInnerTexts();
        assert.ok(textUrls.some(t => t.trim() === c.textUrl), c.id + ' lesson text keeps the URL visible as the link text');
        if (c.id === 'imo-sl-p1') {
          await click(page, '[data-action="lessonAdvance"]');
          await page.waitForSelector('.ll-answer-form');
          const promptHrefs = await page.locator('.lesson-lock .ll-question-prompt a.source-link').evaluateAll(els => els.map(e => e.getAttribute('href')));
          assert.ok(promptHrefs.includes(c.url), 'proof prompt has the official source anchor');
          await fill(page, '#lesson-answer', 'I did not write the odd prime factor step or the power of 2 step properly');
          await click(page, '.ll-answer-form button[type="submit"]');
          await page.waitForSelector('.ll-feedback', { timeout: 8000 });
          const fb = await page.locator('.ll-feedback').innerText();
          assert.match(fb, /not quite/i, 'negated proof answer must not be marked correct');
          assert.ok(!/Correct: you included/i.test(fb), 'negated answer must not earn rubric rows');
          assert.match(await page.locator('.ll-mark-note').innerText(), /key-point matching.*can miss nuance/i, 'proof feedback shows key-point matching note');
          assert.ok(!/examiner-level marking that/i.test(fb), 'never claims examiner-level marking');
        }
        assert.deepEqual(errors, []);
      } finally { await app.close(); }
    }
  });

  await test('olympiad IMO lesson: Ask answers, hints, refuses honestly, Freebuff stays allowed, finish updates progress', async () => {
    const { app, page, errors } = await launch({ seed: true });
    try {
      await page.waitForSelector('.app-shell');
      await click(page, '[data-action="go"][data-view="olympiad"]');
      await waitText(page, 'Olympiad hub');
      await click(page, '.oly-topic[data-lesson-id="imo-nt-modular"]');
      await page.waitForSelector('.lesson-lock', { timeout: 10000 });
      await waitText(page, 'IMO · Mathematics · Olympiad');
      await waitText(page, 'Ask about this lesson');
      await waitText(page, 'Worked example');
      await shot(page, '82-olympiad-imo-lesson');
      const answerText = await askLesson(page, 'What is modular arithmetic?');
      assert.match(answerText, /modular arithmetic|remainder/i);
      assert.ok(await page.locator('#ll-ask-result .ll-ask-example').count() > 0, 'Ask answer should show a worked example');
      await shot(page, '83-ask-panel');
      await click(page, '[data-action="lessonAdvance"]');
      await page.waitForSelector('.ll-answer-form');
      const cur = await lessonCurrent(page);
      const hintText = await askLesson(page, 'Give me a hint');
      assert.ok(await page.locator('#ll-ask-result .ll-ask-card.is-hint').count() === 1, 'hint request should show a hint card');
      assert.ok(hintText.length > 20);
      if (cur.q && cur.q.answer) {
        const ans = String(cur.q.answer).trim();
        const hintAnswer = await page.locator('#ll-ask-result .ll-ask-answer').innerText();
        if (cur.q.type === 'numeric' || cur.q.type === 'typed') {
          const re = new RegExp('(^|[^a-z0-9.])' + ans.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-z0-9.]|$)', 'i');
          assert.ok(!re.test(hintAnswer), 'hint should not reveal the marked answer: ' + hintAnswer);
        }
      }
      const unText = await askLesson(page, 'What is the capital of France?');
      assert.equal(await page.locator('#ll-ask-result .ll-ask-card.is-unsupported').count(), 1, 'unrelated question should be refused');
      assert.match(unText, /cannot answer/i);
      assert.match(unText, /Freebuff/i);
      assert.match(unText, /re-read step \d+/i);
      const before = await page.evaluate(async () => (await window.ontask.getSnapshot()).activeLesson.sessionId);
      const a3 = await askLesson(page, 'What is a modular inverse?');
      assert.match(a3, /inverse|ab ≡ 1/i);
      await click(page, '.ll-freebuff-btn');
      await page.waitForTimeout(500);
      const clip = await page.evaluate(() => window.ontask.test.readClipboard());
      assert.match(clip.text, /Lesson or paper: /, 'Freebuff message needs the lesson title');
      assert.match(clip.text, /Modular arithmetic/i, 'Freebuff message needs the lesson title text');
      assert.match(clip.text, /Step or question: Step \d of \d/, 'Freebuff message needs the step');
      assert.match(clip.text, /Question: /, 'Freebuff message needs the question');
      assert.match(clip.text, /What is a modular inverse\?/, 'Freebuff message needs the student question');
      assert.ok((await page.locator('.ll-freebuff-status').innerText()).match(/copied/i), 'handoff status should confirm the copy');
      const after = await page.evaluate(async () => (await window.ontask.getSnapshot()).activeLesson.sessionId);
      assert.equal(after, before, 'Ask Freebuff handoff must not end the lesson');
      assert.equal(await page.locator('.lesson-lock').count(), 1, 'lesson lock must stay after Ask Freebuff handoff');
      await finishLessonFlow(page);
      await page.waitForSelector('.ll-done');
      await click(page, '[data-action="lessonFinish"]');
      await page.waitForSelector('.lessons-page', { timeout: 10000 });
      await click(page, '[data-action="go"][data-view="olympiad"]');
      await waitText(page, 'Olympiad hub');
      await waitText(page, '1 / 58 lessons complete');
      assert.equal(await page.locator('.oly-topic.is-done').count(), 1, 'completed IMO lesson should show as done');
      const hist = await page.evaluate(async () => (await window.ontask.getSnapshot()).data.lessonSessions);
      assert.equal(hist[hist.length - 1].track, 'imo');
      assert.deepEqual(errors, []);
    } finally { await app.close(); }
  });

  await test('olympiad IChO and BIO lessons run from the hub with Ask and update per-track progress', async () => {
    const { app, page, errors } = await launch({ seed: true });
    try {
      await page.waitForSelector('.app-shell');
      await click(page, '[data-action="go"][data-view="olympiad"]');
      await waitText(page, 'Olympiad hub');
      await click(page, '.oly-track-card[data-track="icho"]');
      await waitText(page, 'Stoichiometry and analytical calculations');
      await click(page, '.oly-topic[data-lesson-id="icho-stoich-titration"]');
      await page.waitForSelector('.lesson-lock', { timeout: 10000 });
      await waitText(page, 'IChO · Chemistry · Olympiad');
      await waitText(page, 'Ask about this lesson');
      const a1 = await askLesson(page, 'What is a titration?');
      assert.match(a1, /titration|volumetric|known concentration/i);
      await shot(page, '84-olympiad-icho-lesson');
      await finishLessonFlow(page);
      await page.waitForSelector('.ll-done');
      await click(page, '[data-action="lessonFinish"]');
      await page.waitForSelector('.lessons-page', { timeout: 10000 });
      await click(page, '[data-action="go"][data-view="olympiad"]');
      await waitText(page, 'Olympiad hub');
      await click(page, '.oly-track-card[data-track="bio"]');
      await waitText(page, 'Programming foundations');
      await click(page, '.oly-topic[data-lesson-id="bio-graph-shortest"]');
      await page.waitForSelector('.lesson-lock', { timeout: 10000 });
      await waitText(page, 'BIO · Computer Science · Olympiad');
      await waitText(page, 'Ask about this lesson');
      const a2 = await askLesson(page, 'What is Dijkstra?');
      assert.match(a2, /shortest path|priority queue|non-negative/i);
      await shot(page, '85-olympiad-bio-lesson');
      await finishLessonFlow(page);
      await page.waitForSelector('.ll-done');
      await click(page, '[data-action="lessonFinish"]');
      await page.waitForSelector('.lessons-page', { timeout: 10000 });
      await click(page, '[data-action="go"][data-view="olympiad"]');
      await waitText(page, 'Olympiad hub');
      const hubText = await text(page);
      assert.match(hubText, /1 \/ 42 lessons complete/);
      const hist = await page.evaluate(async () => (await window.ontask.getSnapshot()).data.lessonSessions);
      assert.deepEqual(hist.map(r => r.track), ['icho', 'bio']);
      assert.ok(hist.every(r => r.completed), 'IChO and BIO lessons should complete');
      assert.deepEqual(errors, []);
    } finally { await app.close(); }
  });

  await test('mock paper: study-today card, timed lock, submit answers, score report, weak-topic redo and saved history', async () => {
    const { app, page, errors } = await launch({ seed: true });
    const readMockQ = async () => page.evaluate(async () => {
      const snap = await window.ontask.getSnapshot();
      const p = snap.activeLesson;
      if (!p || !p.view || p.view.kind !== 'mock') return null;
      const paper = window.OnTaskMockPapers.getPaper(p.view.paperId);
      const q = paper.questions[p.view.currentIndex];
      return { id: q.id, kind: q.kind, expected: window.OnTaskMockPapers.expectedAnswer(q), model: q.model || '', prompt: p.view.current.prompt };
    });
    const submitMock = async (answer) => {
      const loc = page.locator('#mock-answer').filter({ visible: true }).first();
      await loc.waitFor({ state: 'visible', timeout: 8000 });
      await loc.fill(String(answer));
      await page.locator('form[data-form="mockAnswer"] button[type="submit"]').click();
      await page.waitForSelector('.mock-feedback', { timeout: 8000 });
      await page.waitForTimeout(200);
    };
    try {
      await page.waitForSelector('.app-shell');
      await resize(app, 1440, 960);
      await click(page, '[data-action="go"][data-view="olympiad"]');
      await waitText(page, 'Olympiad hub');
      await waitText(page, 'Study today');
      const hubText = await text(page);
      assert.match(hubText, /nearest mock paper/i, 'study card should show the nearest mock paper');
      assert.match(hubText, /IMO Mock Paper 1/, 'study card should name the nearest IMO paper');
      assert.match(hubText, /Jan 2027/, 'study card should show the nearest mock paper date');
      const studyBtn = page.locator('.oly-study-start');
      assert.ok(await studyBtn.count() === 1, 'study card needs a next-lesson button');
      assert.ok(await studyBtn.getAttribute('data-lesson-id'), 'next-lesson button needs a lesson id');
      assert.equal(await page.locator('.oly-study-mock-btn').getAttribute('data-paper-id'), 'imo-mock-1', 'study card should open the nearest mock paper');
      await shot(page, '90-olympiad-study-today');
      await click(page, '.oly-study-mock-btn');
      await page.waitForSelector('.mock-lock', { timeout: 10000 });
      await waitText(page, 'Question 1 of 5');
      await waitText(page, 'Time left');
      const timer0 = (await page.locator('.mock-timer').innerText()).trim();
      assert.match(timer0, /^\d{2}:\d{2}$/, 'mock timer should show mm:ss, got ' + timer0);
      await page.evaluate(() => window.ontask.test.advance(5));
      await page.waitForTimeout(700);
      const timer1 = (await page.locator('.mock-timer').innerText()).trim();
      assert.notEqual(timer1, timer0, 'timer should tick down while the mock paper runs');
      const toSec = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
      assert.ok(toSec(timer1) <= toSec(timer0) - 4, 'timer should drop by about 5 seconds, was ' + timer0 + ' now ' + timer1);
      await shot(page, '91-mock-paper-timer');
      // Ask Freebuff handoff from a mock paper copies the paper, question and prompt and keeps the lock on.
      const mockSession = await page.evaluate(async () => (await window.ontask.getSnapshot()).activeLesson.sessionId);
      await click(page, '.mock-freebuff-btn');
      await page.waitForTimeout(500);
      const mockClip = await page.evaluate(() => window.ontask.test.readClipboard());
      assert.match(mockClip.text, /Number theory and algebra/, 'mock handoff needs the paper title');
      assert.match(mockClip.text, /Question 1 of 5/, 'mock handoff needs the question number');
      assert.match(mockClip.text, /Question: Find the smallest/, 'mock handoff needs the question prompt');
      assert.equal(await page.evaluate(async () => (await window.ontask.getSnapshot()).activeLesson.sessionId), mockSession, 'mock Freebuff handoff must not end the paper');
      assert.equal(await page.locator('.mock-lock').count(), 1, 'mock lock stays on after Freebuff handoff');
      // Q1 right (3), Q2 wrong (0), Q3 right (3), Q4 written wrong (0), Q5 written model (5) = 11 / 18.
      let q = await readMockQ();
      await submitMock(q.expected);
      assert.match(await page.locator('.mock-feedback').innerText(), /3 \/ 3/, 'Q1 should score 3 / 3');
      await click(page, '[data-action="mockNext"]');
      await page.waitForSelector('.mock-answer-form');
      await waitText(page, 'Question 2 of 5');
      q = await readMockQ();
      await submitMock('999999');
      assert.match(await page.locator('.mock-feedback').innerText(), /0 \/ 3/, 'wrong Q2 should score 0 / 3');
      await click(page, '[data-action="mockNext"]');
      await page.waitForSelector('.mock-answer-form');
      q = await readMockQ();
      await submitMock(q.expected);
      assert.match(await page.locator('.mock-feedback').innerText(), /3 \/ 3/, 'Q3 should score 3 / 3');
      await click(page, '[data-action="mockNext"]');
      await page.waitForSelector('.mock-answer-form');
      await waitText(page, 'Question 4 of 5');
      await submitMock('I do not know.');
      const writtenFb = await page.locator('.mock-feedback').innerText();
      assert.match(writtenFb, /mark scheme/i, 'written feedback should show the key-point checklist');
      assert.match(writtenFb, /missed/i, 'wrong written answer should show missed key points');
      assert.ok(await page.locator('.mock-points-live li.is-miss').count() >= 2, 'key point rows should show missed points');
      await click(page, '[data-action="mockNext"]');
      await page.waitForSelector('.mock-answer-form');
      await waitText(page, 'Question 5 of 5');
      q = await readMockQ();
      assert.ok(q.model.length > 20, 'Q5 model answer available');
      await submitMock(q.model);
      const modelFb = await page.locator('.mock-feedback').innerText();
      assert.match(modelFb, /5 \/ 5/, 'model proof answer should earn full marks');
      assert.ok(await page.locator('.mock-points-live li.is-hit').count() >= 2, 'key point rows should show earned points');
      await click(page, '.mock-feedback [data-action="mockFinish"]');
      await page.waitForSelector('.mock-report', { timeout: 10000 });
      await waitText(page, 'Per-topic weaknesses');
      const reportText = await page.locator('.mock-report').innerText();
      assert.match(reportText, /11 \/ 18/, 'report should show 11 / 18');
      assert.match(reportText, /time taken/i, 'report should show time taken');
      assert.match(reportText, /Number theory/, 'report should list the weak topic');
      assert.ok(await page.locator('.mock-redo-btn').count() >= 1, 'report should offer a redo button for the missed topic');
      const redoId = await page.locator('.mock-redo-btn').first().getAttribute('data-lesson-id');
      assert.ok(redoId && redoId.startsWith('imo-'), 'redo button should point to an IMO lesson, got ' + redoId);
      await shot(page, '92-mock-score-report-redo');
      assert.equal(await page.locator('.oly-mock-history-row').count(), 1, 'attempt should be saved in hub mock history');
      const bestTexts = await page.locator('.oly-mock-card .oly-mock-best').allInnerTexts();
      assert.ok(bestTexts.some(t => /Best: 11 \/ 18/.test(t)), 'mock card should show the best score, got ' + JSON.stringify(bestTexts));
      const snap = await page.evaluate(async () => await window.ontask.getSnapshot());
      assert.equal(snap.derived.mockHistory.length, 1, 'all attempts saved in mock history');
      assert.equal(snap.derived.mockHistory[0].kind, 'mock');
      assert.equal(snap.derived.mockHistory[0].mock.score, 11);
      assert.equal(snap.derived.mockHistory[0].mock.maxMarks, 18);
      assert.ok(snap.derived.mockHistory[0].mock.weakTopics.some(w => w.topicTitle === 'Number theory' && w.lost === 7), 'weak topic should track lost marks');
      await click(page, '.mock-redo-btn');
      await page.waitForSelector('.lesson-lock:not(.mock-lock)', { timeout: 10000 });
      await waitText(page, 'Ask about this lesson');
      const redoSnap = await page.evaluate(async () => await window.ontask.getSnapshot());
      assert.equal(redoSnap.activeLesson.mock, undefined, 'redo button should open a normal lesson');
      assert.equal(redoSnap.flags.lessonActive, true, 'redo lesson runs inside Lesson Lock');
      assert.deepEqual(errors, []);
    } finally { await app.close(); }
  });

  await test('olympiad hub and Ask panel at 320 px and 1920 px, light and dark, no horizontal overflow', async () => {
    const { app, page, errors } = await launch({ seed: true });
    try {
      await page.waitForSelector('.app-shell');
      await resize(app, 320, 700);
      await click(page, '[data-action="go"][data-view="olympiad"]');
      await waitText(page, 'Olympiad hub');
      await noHorizontalOverflow(page, '320/olympiad hub');
      await shot(page, '86-olympiad-hub-320');
      await click(page, '.oly-topic[data-lesson-id="imo-nt-modular"]');
      await page.waitForSelector('.lesson-lock', { timeout: 10000 });
      await waitText(page, 'Ask about this lesson');
      const askText = await askLesson(page, 'What is modular arithmetic?');
      assert.match(askText, /modular arithmetic|remainder/i);
      const overflow = async (label) => {
        const m = await page.evaluate(() => { const ll = document.querySelector('.lesson-lock'); return { sw: document.documentElement.scrollWidth, iw: window.innerWidth, lsw: ll ? ll.scrollWidth : 0, lcw: ll ? ll.clientWidth : 0 }; });
        assert.ok(m.sw <= m.iw + 1, label + ': page overflow ' + JSON.stringify(m));
        assert.ok(!m.lsw || m.lsw <= m.lcw + 1, label + ': lesson overflow ' + JSON.stringify(m));
      };
      await overflow('320/light/ask');
      await shot(page, '87-ask-320-light');
      await page.evaluate(() => window.ontask.updatePreferences({ theme: 'dark' }));
      await page.waitForFunction(() => document.documentElement.getAttribute('data-theme') === 'dark');
      await overflow('320/dark/ask');
      await shot(page, '88-ask-320-dark');
      await resize(app, 1920, 1080);
      await page.evaluate(() => window.ontask.updatePreferences({ theme: 'light' }));
      await page.waitForFunction(() => document.documentElement.getAttribute('data-theme') === 'light');
      await overflow('1920/light/ask');
      await shot(page, '89-ask-1920');
      assert.deepEqual(errors, []);
    } finally { await app.close(); }
  });

  await test('lesson flow screenshots: 320, 390, 900 and 1920 px, light and dark, no horizontal overflow', async () => {
    const { app: mApp, page: mPage, errors: mErrors } = await launch({ seed: true });
    try {
      await mPage.waitForSelector('.app-shell');
      for (const [w, h] of [[320, 700], [390, 844], [900, 900], [1920, 1080]]) {
        await resize(mApp, w, h);
        for (const theme of ['light', 'dark']) {
          await mPage.evaluate((t) => window.ontask.updatePreferences({ theme: t }), theme);
          await mPage.waitForFunction((t) => document.documentElement.getAttribute('data-theme') === t, theme);
          await mPage.evaluate(() => { const s = document.querySelector('.app-shell'); if (s) window.scrollTo(0, 0); });
          await mPage.evaluate(() => window.ontask.startLesson({ topic: 'GCSE chemistry moles', level: 'GCSE' }));
          await mPage.waitForSelector('.lesson-lock', { timeout: 10000 });
          await waitText(mPage, 'Worked example');
          const overflow = async (label) => { const m = await mPage.evaluate(() => { const ll = document.querySelector('.lesson-lock'); return { sw: document.documentElement.scrollWidth, iw: window.innerWidth, lsw: ll ? ll.scrollWidth : 0, lcw: ll ? ll.clientWidth : 0 }; }); assert.ok(m.sw <= m.iw + 1, label + ': page overflow ' + JSON.stringify(m)); assert.ok(!m.lsw || m.lsw <= m.lcw + 1, label + ': lesson overflow ' + JSON.stringify(m)); };
          const prefix = w + '-' + theme;
          await overflow(prefix + '/teach');
          await shot(mPage, prefix + '-lesson-teach');
          await click(mPage, '[data-action="lessonAdvance"]');
          await mPage.waitForSelector('.ll-answer-form');
          await overflow(prefix + '/question');
          await shot(mPage, prefix + '-lesson-question');
          const cur = await lessonCurrent(mPage);
          await answerLessonQuestion(mPage, cur.q, 'wrong');
          await mPage.waitForSelector('.ll-feedback.is-wrong');
          await overflow(prefix + '/reteach');
          await shot(mPage, prefix + '-lesson-reteach');
          await click(mPage, '[data-action="lessonAdvance"]');
          const afterWrongShot = await lessonCurrent(mPage);
          if (afterWrongShot && afterWrongShot.stage === 'teach') {
            await mPage.waitForSelector('.ll-teach');
            await click(mPage, '[data-action="lessonAdvance"]');
          }
          await mPage.waitForSelector('.ll-answer-form');
          await finishLessonFlow(mPage);
          await mPage.waitForSelector('.ll-done');
          await overflow(prefix + '/done');
          await shot(mPage, prefix + '-lesson-done');
          await click(mPage, '[data-action="lessonFinish"]');
          await mPage.waitForSelector('.lessons-page', { timeout: 10000 });
        }
      }
      assert.deepEqual(mErrors, []);
    } finally { await mApp.close(); }
  });

  /* ---------- 7. Trial Revision Planner and whiteboard (Round 10) ---------- */
  await test('planner screen: Today card, exam and competition countdowns, weights, checklists and 320 px layout', async () => {
    const { app: pApp, page: pPage, errors: pErrors } = await launch({ seed: true });
    try {
      await waitText(pPage, 'An Inspector Calls');
      await click(pPage, '[data-action="go"][data-view="planner"]');
      await waitText(pPage, 'Trial Revision Planner');
      await waitText(pPage, 'Today card');
      await waitText(pPage, 'Exam countdowns');
      await waitText(pPage, 'English Language');
      await waitText(pPage, 'BIO Round 1');
      await waitText(pPage, 'UKChO Round 1');
      await waitText(pPage, 'Weighted study time outside school lessons');
      await waitText(pPage, 'Competition caps');
      await waitText(pPage, 'What your answers changed');
      assert.equal(await pPage.locator('.planner-cap-list li').count(), 4, 'four competition cap lines shown (BIO, BBO, UKChO and caps)');
      await waitText(pPage, 'BBO Biology');
      await waitText(pPage, 'IMO 2028 · UKChO · BBO roadmap');
      await waitText(pPage, '112 planned hours across 112 one-hour sessions');
      await waitText(pPage, 'Saved missed proof rubric rows');
      await waitText(pPage, 'No missed proof rubric rows saved yet');
      assert.ok(await pPage.locator('.planner-roadmap-list .planner-roadmap-row').count() >= 1, 'roadmap lists upcoming one-hour sessions');
      await waitText(pPage, 'Week A / Week B timetable editor');
      await waitText(pPage, 'Topic checklists');
      await waitText(pPage, 'Every block and its exact resource');
      const blocks = await pPage.locator('.planner-block').count();
      assert.ok(blocks > 100, 'planner should list the full plan, got ' + blocks + ' blocks');
      const startBtns = await pPage.locator('.planner-block [data-action="plannerStartBlock"]').count();
      assert.equal(startBtns, blocks, 'every block has a Start block button');
      const weights = await pPage.locator('.planner-weight-row').count();
      assert.equal(weights, 10, 'ten weighted subjects shown');
      const checks = await pPage.locator('.planner-check-btn').count();
      assert.ok(checks >= 50, 'topic checklists are seeded from the school lists, got ' + checks);
      await waitText(pPage, 'Excluded · not scheduled');
      await shot(pPage, '93-planner');
      await resize(pApp, 320, 700);
      await pPage.waitForTimeout(350);
      await noHorizontalOverflow(pPage, '320/planner');
      const nextBtn = await pPage.locator('.planner-next-btn').first().boundingBox();
      assert.ok(nextBtn && nextBtn.height >= 44, 'big Start next block button');
      await pPage.evaluate(() => { const el = document.querySelector('.planner-block'); if (el) el.scrollIntoView({ block: 'start' }); });
      await pPage.waitForTimeout(150);
      await noHorizontalOverflow(pPage, '320/planner-blocks');
      await shot(pPage, '94-planner-320');
      await click(pPage, '[data-action="go"][data-view="today"]');
      await waitText(pPage, 'Today card');
      assert.equal(await pPage.locator('.planner-today-card').count(), 1, 'Today page carries the planner Today card');
      const brokenCountdownWords = async (label) => {
        const broken = await pPage.evaluate(() => {
          const out = [];
          document.querySelectorAll('.planner-count-name').forEach(el => {
            const node = el.firstChild; if (!node || node.nodeType !== 3) return;
            const t = node.textContent || ''; const re = /\S+/g; let m;
            while ((m = re.exec(t))) {
              const r = document.createRange(); r.setStart(node, m.index); r.setEnd(node, m.index + m[0].length);
              const rects = Array.from(r.getClientRects()).filter(x => x.width > 0 && x.height > 0);
              if (rects.length > 1) out.push({ word: m[0], text: t, rects: rects.length });
            }
          });
          return out;
        });
        assert.deepEqual(broken, [], label + ': countdown subject names must not break mid-word');
      };
      await resize(pApp, 1320, 900);
      await pPage.waitForTimeout(300);
      await brokenCountdownWords('1320/Today card');
      await noHorizontalOverflow(pPage, '1320/Today card');
      await resize(pApp, 320, 700);
      await pPage.waitForTimeout(300);
      await brokenCountdownWords('320/Today card');
      await noHorizontalOverflow(pPage, '320/Today card');
      assert.deepEqual(pErrors, []);
    } finally { await pApp.close(); }
  });

  await test('planner timetable editor: saves a Week B lesson edit and reflows blocks off the new lesson', async () => {
    const { app: tApp, page: tPage, errors: tErrors } = await launch({ seed: true });
    try {
      await waitText(tPage, 'An Inspector Calls');
      await click(tPage, '[data-action="go"][data-view="planner"]');
      await waitText(tPage, 'Week A / Week B timetable editor');
      await click(tPage, '[data-action="plannerWeek"][data-week="B"]');
      await tPage.waitForSelector('input[name="B_Mon_1440"]');
      const before = await tPage.evaluate(() => document.querySelector('input[name="B_Wed_1220"]').value);
      assert.equal(before, 'Gy1', 'default Week B timetable is sb\'s timetable');
      const snapBefore = await tPage.evaluate(async () => await window.ontask.getSnapshot());
      assert.ok(snapBefore.derived.planner.blocks.some(b => b.dateKey === '2027-01-18' && b.start === new Date(2027, 0, 18, 14, 40).getTime()), 'before the edit there is a block at Mon 18 Jan 14:40');
      await fill(tPage, 'input[name="B_Mon_1440"]', 'Ph2');
      await click(tPage, 'form[data-form="plannerTimetable"] button[type="submit"]');
      await waitText(tPage, 'Timetable saved');
      const snapAfter = await tPage.evaluate(async () => await window.ontask.getSnapshot());
      const cell = snapAfter.data.planner.timetable.B.Mon['1440'];
      assert.ok(cell && cell.code === 'Ph2' && cell.subject === 'physics', 'saved timetable edit: ' + JSON.stringify(cell));
      assert.ok(!snapAfter.derived.planner.blocks.some(b => b.start === new Date(2027, 0, 18, 14, 40).getTime()), 'planner reflowed around the new school lesson');
      await shot(tPage, '95-planner-timetable');
      assert.deepEqual(tErrors, []);
    } finally { await tApp.close(); }
  });

  await test('planner start block: opening a block goes straight into that OnTask lesson', async () => {
    const { app: bApp, page: bPage, errors: bErrors } = await launch({ seed: true });
    try {
      await waitText(bPage, 'An Inspector Calls');
      await click(bPage, '[data-action="go"][data-view="planner"]');
      await waitText(bPage, 'Trial Revision Planner');
      const snap = await bPage.evaluate(async () => await window.ontask.getSnapshot());
      const block = snap.derived.planner.blocks.find(x => x.resource && x.resource.type === 'lesson');
      assert.ok(block, 'planner has an OnTask lesson block to open');
      await click(bPage, '[data-action="plannerStartBlock"][data-block-id="' + block.id + '"]');
      await bPage.waitForSelector('.lesson-lock', { timeout: 12000 });
      const active = await bPage.evaluate(async () => await window.ontask.getSnapshot());
      assert.ok(active.activeLesson && active.activeLesson.lesson, 'lesson opened in Lesson Lock');
      assert.equal(active.activeLesson.lesson.id, block.resource.lessonId, 'opened the exact lesson named by the block');
      assert.equal(active.data.activeSession.mode, 'lesson');
      await waitText(bPage, 'Question 1 of');
      assert.deepEqual(bErrors, []);
    } finally { await bApp.close(); }
  });

  await test('Physics and Chemistry courses: library filters and badges, 320 px lock layout, planner checklists and blocks open new mastery lessons', async () => {
    const { app: sciApp, page: sciPage, errors: sciErrors } = await launch({ seed: true });
    try {
      await waitText(sciPage, 'An Inspector Calls');
      await click(sciPage, '[data-action="go"][data-view="lessons"]');
      await waitText(sciPage, 'Lesson library');
      await waitText(sciPage, '1386 built-in lessons work offline');
      await sciPage.selectOption('.lesson-subject-select', 'physics');
      await sciPage.waitForSelector('.lesson-card[data-lesson-id="physics-course-slg-specific-heat-capacity"]', { timeout: 10000 });
      assert.equal(await sciPage.locator('.lesson-card[data-lesson-id^="physics-course-"]').count(), 107, 'Physics filter shows all 107 course lessons');
      assert.ok(await sciPage.locator('.lesson-card[data-lesson-id="physics-course-forces-units-scalars-vectors"] .lesson-card-meta.is-trial').count() === 1, 'Physics trial badge on lesson card');
      await sciPage.selectOption('.lesson-subject-select', 'chemistry');
      await sciPage.waitForSelector('.lesson-card[data-lesson-id="chemistry-course-organic-alcohols"]', { timeout: 10000 });
      assert.equal(await sciPage.locator('.lesson-card[data-lesson-id^="chemistry-course-"]').count(), 114, 'Chemistry filter shows all 114 course lessons');
      assert.match(await sciPage.locator('.lesson-card[data-lesson-id="chemistry-course-organic-alcohols"]').innerText(), /Extension \(bold\)/, 'Extension (bold) badge on Chemistry card');
      assert.match(await sciPage.locator('.lesson-card[data-lesson-id="chemistry-course-states-particles"]').innerText(), /Core \(non-bold\)/, 'Core (non-bold) badge on Chemistry card');
      await sciPage.selectOption('.lesson-subject-select', 'physics');
      await sciPage.waitForSelector('.lesson-card[data-lesson-id="physics-course-slg-specific-heat-capacity"]', { timeout: 10000 });
      assert.match(await sciPage.locator('.lesson-card[data-lesson-id="physics-course-forces-units-scalars-vectors"]').innerText(), /4PH1 1\.1/, 'spec point shown on Physics card');
      assert.match(await sciPage.locator('.lesson-card[data-lesson-id="physics-course-slg-specific-heat-capacity"]').innerText(), /Summer exams \(not in January trial\)/, 'summer-only Physics badge on lesson card');
      await shot(sciPage, '96-physics-course-library');
      await sciPage.locator('.lesson-card[data-lesson-id="physics-course-slg-specific-heat-capacity"]').scrollIntoViewIfNeeded();
      await click(sciPage, '.lesson-card[data-lesson-id="physics-course-slg-specific-heat-capacity"]');
      await sciPage.waitForSelector('.lesson-lock', { timeout: 12000 });
      await waitText(sciPage, 'Question 1 of');
      assert.match(await sciPage.locator('.ll-meta').innerText(), /4PH1 5\.12P/, 'Physics lock shows spec point');
      assert.match(await sciPage.locator('.ll-meta').innerText(), /Summer exams \(not in January trial\)/, 'Physics lock shows summer-only tag');
      await shot(sciPage, '97-physics-summer-lock');
      await resize(sciApp, 320, 700);
      await sciPage.waitForTimeout(350);
      await noHorizontalOverflow(sciPage, '320/physics-summer-lock');
      assert.deepEqual(sciErrors, []);
      await sciApp.close();
      const { app: sci2App, page: sci2Page, errors: sci2Errors } = await launch({ seed: true });
      try {
        await waitText(sci2Page, 'An Inspector Calls');
        await click(sci2Page, '[data-action="go"][data-view="planner"]');
        await waitText(sci2Page, 'Topic checklists');
        await waitText(sci2Page, 'January trial list');
        await waitText(sci2Page, 'Summer exams · not in January trial');
        await waitText(sci2Page, 'Extension / bold');
        await waitText(sci2Page, 'Core (non-bold)');
        const sciSnap = await sci2Page.evaluate(async () => await window.ontask.getSnapshot());
        const pyBlocks = sciSnap.derived.planner.blocks.filter(b => b.kind === 'exam' && b.subject === 'physics');
        const chBlocks = sciSnap.derived.planner.blocks.filter(b => b.kind === 'exam' && b.subject === 'chemistry');
        assert.ok(pyBlocks.length > 0 && pyBlocks.every(b => /^physics-course-/.test(b.resource.lessonId || '')), 'every planned Physics block opens a new Physics course lesson');
        assert.ok(chBlocks.length > 0 && chBlocks.every(b => /^chemistry-course-/.test(b.resource.lessonId || '')), 'every planned Chemistry block opens a new Chemistry course lesson');
        assert.ok(!pyBlocks.some(b => /summer/.test(b.topicId || '')), 'summer-only Physics topics are not scheduled before the January trial');
        const block = chBlocks[0];
        await click(sci2Page, '[data-action="plannerStartBlock"][data-block-id="' + block.id + '"]');
        await sci2Page.waitForSelector('.lesson-lock', { timeout: 12000 });
        await waitText(sci2Page, 'Question 1 of');
        const sciActive = await sci2Page.evaluate(async () => await window.ontask.getSnapshot());
        assert.equal(sciActive.activeLesson.lesson.id, block.resource.lessonId, 'planner Chemistry block opened the exact course lesson');
        assert.match(await sci2Page.locator('.ll-meta').innerText(), /4CH1 /, 'Chemistry lock shows spec point');
        assert.match(await sci2Page.locator('.ll-meta').innerText(), /Core \(non-bold\)|Extension \(bold\)/, 'Chemistry lock shows Core or Extension tag');
        await waitText(sci2Page, 'Question 1 of');
        assert.deepEqual(sci2Errors, []);
      } finally { await sci2App.close(); }
    } finally { try { await sciApp.close(); } catch (e) {} }
  });

  await test('Biology course: library filter and badges, 320 px lock layout, planner checklist and blocks open January trial mastery lessons', async () => {
    const { app: bioApp, page: bioPage, errors: bioErrors } = await launch({ seed: true });
    try {
      await waitText(bioPage, 'An Inspector Calls');
      await click(bioPage, '[data-action="go"][data-view="lessons"]');
      await waitText(bioPage, 'Lesson library');
      await waitText(bioPage, '1386 built-in lessons work offline');
      await bioPage.selectOption('.lesson-subject-select', 'biology');
      await bioPage.waitForSelector('.lesson-card[data-lesson-id="biology-course-hydrogencarbonate-practical"]', { timeout: 10000 });
      assert.equal(await bioPage.locator('.lesson-card[data-lesson-id^="biology-course-"]').count(), 126, 'Biology filter shows all 126 course lessons');
      const hydCard = await bioPage.locator('.lesson-card[data-lesson-id="biology-course-hydrogencarbonate-practical"]').innerText();
      assert.match(hydCard, /4BI1 2\.45B/, 'spec point on Biology card');
      assert.match(hydCard, /Stretch/, 'difficulty badge on Biology card');
      assert.match(hydCard, /Triple Award only \(B\)/, 'Triple Award only badge on Biology card');
      assert.match(hydCard, /Core practical/, 'Core practical badge on Biology card');
      assert.match(hydCard, /January trial list/, 'January trial badge on Biology card');
      assert.match(await bioPage.locator('.lesson-card[data-lesson-id="biology-course-bile-liver-gallbladder"]').innerText(), /Bile/, 'bile lesson in Biology filter');
      await shot(bioPage, '104-biology-course-library');
      await bioPage.locator('.lesson-card[data-lesson-id="biology-course-hydrogencarbonate-practical"]').scrollIntoViewIfNeeded();
      await click(bioPage, '.lesson-card[data-lesson-id="biology-course-hydrogencarbonate-practical"]');
      await bioPage.waitForSelector('.lesson-lock', { timeout: 12000 });
      await waitText(bioPage, 'Question 1 of');
      const bioLockMeta = await bioPage.locator('.ll-meta').innerText();
      assert.match(bioLockMeta, /4BI1 2\.45B/, 'Biology lock shows spec point');
      assert.match(bioLockMeta, /Stretch/, 'Biology lock shows difficulty');
      assert.match(bioLockMeta, /Triple Award only \(B\)/, 'Biology lock shows Triple Award only tag');
      assert.match(bioLockMeta, /Core practical/, 'Biology lock shows Core practical tag');
      assert.match(bioLockMeta, /January trial list/, 'Biology lock shows January trial tag');
      await shot(bioPage, '105-biology-course-lock');
      await resize(bioApp, 320, 700);
      await bioPage.waitForTimeout(350);
      await noHorizontalOverflow(bioPage, '320/biology-course-lock');
      assert.deepEqual(bioErrors, []);
    } finally { await bioApp.close(); }
    const { app: bio2App, page: bio2Page, errors: bio2Errors } = await launch({ seed: true });
    try {
      await waitText(bio2Page, 'An Inspector Calls');
      await click(bio2Page, '[data-action="go"][data-view="planner"]');
      await waitText(bio2Page, 'Topic checklists');
      await waitText(bio2Page, 'January trial list');
      await waitText(bio2Page, 'Triple Award only (B)');
      await waitText(bio2Page, 'Core practical');
      const bioTopics = await bio2Page.evaluate(() => (window.OnTaskPlanner.CHECKLISTS.biology || []).map(t => ({ id: t.id, lessonId: t.resource && t.resource.lessonId, triple: !!t.triple, practical: !!t.practical })));
      assert.equal(bioTopics.length, 21, 'Biology checklist shows 21 January trial topics');
      assert.ok(bioTopics.every(t => /^biology-course-/.test(t.lessonId || '')), 'every Biology checklist topic opens a new Biology course lesson');
      assert.ok(bioTopics.some(t => t.triple), 'Biology checklist marks Triple Award only (B) topics');
      assert.ok(bioTopics.some(t => t.practical), 'Biology checklist marks core practical topics');
      const bioSnap = await bio2Page.evaluate(async () => await window.ontask.getSnapshot());
      const bioBlocks = bioSnap.derived.planner.blocks.filter(b => b.kind === 'exam' && b.subject === 'biology');
      assert.ok(bioBlocks.length >= 21, 'Biology blocks scheduled, got ' + bioBlocks.length);
      assert.ok(bioBlocks.every(b => /^biology-course-/.test(b.resource.lessonId || '')), 'every planned Biology block opens a Biology course lesson');
      assert.ok(bioBlocks.every(b => /Edexcel IGCSE Biology 4BI1/.test(b.checklistNote || '') && /January trial list/.test(b.checklistNote || '')), 'every Biology block shows its exam board and January trial note');
      assert.ok(bioTopics.every(t => bioBlocks.some(b => b.topicId === t.id)), 'every Biology checklist topic is scheduled');
      const block = bioBlocks.find(b => b.topicId === 'bio-plant-gas-exchange') || bioBlocks[0];
      await bio2Page.locator('[data-action="plannerStartBlock"][data-block-id="' + block.id + '"]').scrollIntoViewIfNeeded();
      await click(bio2Page, '[data-action="plannerStartBlock"][data-block-id="' + block.id + '"]');
      await bio2Page.waitForSelector('.lesson-lock', { timeout: 12000 });
      await waitText(bio2Page, 'Question 1 of');
      const bioActive = await bio2Page.evaluate(async () => await window.ontask.getSnapshot());
      assert.equal(bioActive.activeLesson.lesson.id, block.resource.lessonId, 'planner Biology block opened the exact Biology lesson');
      const bioPlanMeta = await bio2Page.locator('.ll-meta').innerText();
      assert.match(bioPlanMeta, /4BI1 /, 'Biology planner lock shows spec point');
      assert.match(bioPlanMeta, /Triple Award only \(B\)/, 'Biology planner lock shows Triple Award only tag');
      assert.match(bioPlanMeta, /Core practical/, 'Biology planner lock shows Core practical tag');
      assert.match(bioPlanMeta, /January trial list/, 'Biology planner lock shows January trial tag');
      await shot(bio2Page, '106-biology-planner-lock');
      assert.deepEqual(bio2Errors, []);
    } finally { await bio2App.close(); }
  });

  await test('Geography course: library filter and badges, 320 px lock layout, planner checklist and blocks open January trial mastery lessons', async () => {
    const { app: geoApp, page: geoPage, errors: geoErrors } = await launch({ seed: true });
    try {
      await waitText(geoPage, 'An Inspector Calls');
      await click(geoPage, '[data-action="go"][data-view="lessons"]');
      await waitText(geoPage, 'Lesson library');
      await waitText(geoPage, '1386 built-in lessons work offline');
      await geoPage.selectOption('.lesson-subject-select', 'geography');
      await geoPage.waitForSelector('.lesson-card[data-lesson-id="geography-course-chile-earthquake-case-study"]', { timeout: 10000 });
      assert.equal(await geoPage.locator('.lesson-card[data-lesson-id^="geography-course-"]').count(), 147, 'Geography filter shows all 147 course lessons');
      const chileCard = await geoPage.locator('.lesson-card[data-lesson-id="geography-course-chile-earthquake-case-study"]').innerText();
      assert.match(chileCard, /Paper 1/, 'Paper 1 badge on Geography card');
      assert.match(chileCard, /Case study: Chile 2010 earthquake \(HIC\)/, 'named case study badge on Geography card');
      assert.match(chileCard, /AQA 8035 3\.1\.1\.2/, 'spec point on Geography card');
      assert.match(chileCard, /Stretch/, 'difficulty badge on Geography card');
      assert.match(chileCard, /January trial list/, 'January trial badge on Geography card');
      const mapCard = await geoPage.locator('.lesson-card[data-lesson-id="geography-course-map-skills-os-grid-references"]').innerText();
      assert.match(mapCard, /Paper 3/, 'Paper 3 badge on skills card');
      assert.match(mapCard, /Geographical skills/, 'Geographical skills badge on skills card');
      await shot(geoPage, '107-geography-course-library');
      await geoPage.locator('.lesson-card[data-lesson-id="geography-course-chile-earthquake-case-study"]').scrollIntoViewIfNeeded();
      await click(geoPage, '.lesson-card[data-lesson-id="geography-course-chile-earthquake-case-study"]');
      await geoPage.waitForSelector('.lesson-lock', { timeout: 12000 });
      await waitText(geoPage, 'Question 1 of');
      const geoLockMeta = await geoPage.locator('.ll-meta').innerText();
      assert.match(geoLockMeta, /Paper 1/, 'Geography lock shows Paper 1');
      assert.match(geoLockMeta, /Case study: Chile 2010 earthquake \(HIC\)/, 'Geography lock shows case study badge');
      assert.match(geoLockMeta, /AQA 8035 3\.1\.1\.2/, 'Geography lock shows spec point');
      assert.match(geoLockMeta, /Stretch/, 'Geography lock shows difficulty');
      assert.match(geoLockMeta, /January trial list/, 'Geography lock shows January trial tag');
      await shot(geoPage, '108-geography-course-lock');
      await resize(geoApp, 320, 700);
      await geoPage.waitForTimeout(350);
      await noHorizontalOverflow(geoPage, '320/geography-course-lock');
      assert.deepEqual(geoErrors, []);
    } finally { await geoApp.close(); }
    const { app: geo2App, page: geo2Page, errors: geo2Errors } = await launch({ seed: true });
    try {
      await waitText(geo2Page, 'An Inspector Calls');
      await click(geo2Page, '[data-action="go"][data-view="planner"]');
      await waitText(geo2Page, 'Topic checklists');
      await waitText(geo2Page, 'Paper 1 · Tectonic hazards');
      await waitText(geo2Page, 'Case study');
      await waitText(geo2Page, 'Geographical skills');
      const geoT = await geo2Page.evaluate(() => (window.OnTaskPlanner.CHECKLISTS.geography || []).map(t => ({ id: t.id, lessonId: t.resource && t.resource.lessonId, paper: t.paper, caseStudy: !!t.caseStudy, skills: !!t.skills })));
      assert.equal(geoT.length, 43, 'Geography checklist shows 43 January trial topics');
      assert.ok(geoT.every(t => /^geography-course-/.test(t.lessonId || '')), 'every Geography checklist topic opens a new Geography course lesson');
      assert.ok(geoT.some(t => t.paper === 1) && geoT.some(t => t.paper === 2) && geoT.some(t => t.paper === 3), 'Geography checklist marks Paper 1, Paper 2 and Paper 3');
      assert.ok(geoT.some(t => t.caseStudy), 'Geography checklist marks case study topics');
      assert.ok(geoT.some(t => t.skills), 'Geography checklist marks skills topics');
      const geoSnap = await geo2Page.evaluate(async () => await window.ontask.getSnapshot());
      const geoBlocks = geoSnap.derived.planner.blocks.filter(b => b.kind === 'exam' && b.subject === 'geography');
      assert.ok(geoBlocks.length >= 43, 'Geography blocks scheduled, got ' + geoBlocks.length);
      assert.ok(geoBlocks.every(b => /^geography-course-/.test(b.resource.lessonId || '')), 'every planned Geography block opens a Geography course lesson');
      assert.ok(geoBlocks.every(b => /AQA GCSE Geography 8035/.test(b.checklistNote || '') && /Paper [123]/.test(b.checklistNote || '') && /January trial list/.test(b.checklistNote || '')), 'every Geography block shows its exam board, paper and January trial note');
      assert.ok(geoT.every(t => geoBlocks.some(b => b.topicId === t.id)), 'every Geography checklist topic is scheduled');
      const block = geoBlocks.find(b => b.topicId === 'geo-tectonics-chile') || geoBlocks[0];
      await geo2Page.locator('[data-action="plannerStartBlock"][data-block-id="' + block.id + '"]').scrollIntoViewIfNeeded();
      await click(geo2Page, '[data-action="plannerStartBlock"][data-block-id="' + block.id + '"]');
      await geo2Page.waitForSelector('.lesson-lock', { timeout: 12000 });
      await waitText(geo2Page, 'Question 1 of');
      const geoActive = await geo2Page.evaluate(async () => await window.ontask.getSnapshot());
      assert.equal(geoActive.activeLesson.lesson.id, block.resource.lessonId, 'planner Geography block opened the exact Geography lesson');
      const geoPlanMeta = await geo2Page.locator('.ll-meta').innerText();
      assert.match(geoPlanMeta, /Paper 1/, 'Geography planner lock shows Paper 1');
      assert.match(geoPlanMeta, /Case study: Chile 2010 earthquake \(HIC\)/, 'Geography planner lock shows case study tag');
      assert.match(geoPlanMeta, /AQA 8035 3\.1\.1\.2/, 'Geography planner lock shows spec point');
      assert.match(geoPlanMeta, /January trial list/, 'Geography planner lock shows January trial tag');
      await shot(geo2Page, '109-geography-planner-lock');
      assert.deepEqual(geo2Errors, []);
    } finally { await geo2App.close(); }
  });

  await test('English Language and Literature courses: library filters and badges, 320 px lock layout, planner checklist and blocks open January trial mastery lessons', async () => {
    const { app: engApp, page: engPage, errors: engErrors } = await launch({ seed: true });
    try {
      await waitText(engPage, 'An Inspector Calls');
      await click(engPage, '[data-action="go"][data-view="lessons"]');
      await waitText(engPage, 'Lesson library');
      await waitText(engPage, '1386 built-in lessons work offline');
      await engPage.selectOption('.lesson-subject-select', 'english-language');
      await engPage.waitForSelector('.lesson-card[data-lesson-id="english-language-course-lang-p1-anthology-dangers-single-story"]', { timeout: 10000 });
      assert.equal(await engPage.locator('.lesson-card[data-lesson-id^="english-language-course-"]').count(), 58, 'English Language filter shows all 58 course lessons');
      const adichieCard = await engPage.locator('.lesson-card[data-lesson-id="english-language-course-lang-p1-anthology-dangers-single-story"]').innerText();
      assert.match(adichieCard, /Paper 1/, 'Paper 1 badge on English Language card');
      assert.match(adichieCard, /Language/, 'Language subject badge on English Language card');
      assert.match(adichieCard, /4EA1\/01-A/, 'spec reference on English Language card');
      assert.match(adichieCard, /Core/, 'difficulty badge on English Language card');
      assert.match(adichieCard, /January trial list/, 'January trial badge on English Language card');
      await engPage.selectOption('.lesson-subject-select', 'english-literature');
      await engPage.waitForSelector('.lesson-card[data-lesson-id="english-literature-course-macbeth-extract-essay-skills"]', { timeout: 10000 });
      assert.equal(await engPage.locator('.lesson-card[data-lesson-id^="english-literature-course-"]').count(), 84, 'English Literature filter shows all 84 course lessons');
      const macbethCard = await engPage.locator('.lesson-card[data-lesson-id="english-literature-course-macbeth-extract-essay-skills"]').innerText();
      assert.match(macbethCard, /Paper 2/, 'Paper 2 badge on English Literature card');
      assert.match(macbethCard, /Literature/, 'Literature subject badge on English Literature card');
      assert.match(macbethCard, /4ET1\/02-B/, 'spec reference on English Literature card');
      assert.match(macbethCard, /Stretch/, 'difficulty badge on English Literature card');
      assert.match(macbethCard, /January trial list/, 'January trial badge on English Literature card');
      await shot(engPage, '110-english-course-library');
      await engPage.selectOption('.lesson-subject-select', 'english-language');
      await engPage.waitForSelector('.lesson-card[data-lesson-id="english-language-course-lang-p1-anthology-dangers-single-story"]', { timeout: 10000 });
      await engPage.locator('.lesson-card[data-lesson-id="english-language-course-lang-p1-anthology-dangers-single-story"]').scrollIntoViewIfNeeded();
      await click(engPage, '.lesson-card[data-lesson-id="english-language-course-lang-p1-anthology-dangers-single-story"]');
      await engPage.waitForSelector('.lesson-lock', { timeout: 12000 });
      await waitText(engPage, 'Question 1 of');
      const engLockMeta = await engPage.locator('.ll-meta').innerText();
      assert.match(engLockMeta, /Paper 1/, 'English lock shows Paper 1');
      assert.match(engLockMeta, /Language/, 'English lock shows the Language subject badge');
      assert.match(engLockMeta, /4EA1\/01-A/, 'English lock shows spec reference');
      assert.match(engLockMeta, /Core/, 'English lock shows difficulty');
      assert.match(engLockMeta, /January trial list/, 'English lock shows January trial tag');
      await shot(engPage, '111-english-course-lock');
      await resize(engApp, 320, 700);
      await engPage.waitForTimeout(350);
      await noHorizontalOverflow(engPage, '320/english-course-lock');
      assert.deepEqual(engErrors, []);
    } finally { await engApp.close(); }
    const { app: eng2App, page: eng2Page, errors: eng2Errors } = await launch({ seed: true });
    try {
      await waitText(eng2Page, 'An Inspector Calls');
      await click(eng2Page, '[data-action="go"][data-view="planner"]');
      await waitText(eng2Page, 'Topic checklists');
      await waitText(eng2Page, 'Paper 1 · The Danger of a Single Story');
      await waitText(eng2Page, 'Anthology text');
      await waitText(eng2Page, 'Paper 2 · Macbeth context');
      const engT = await eng2Page.evaluate(() => ({
        language: (window.OnTaskPlanner.CHECKLISTS['english-language'] || []).map(t => ({ id: t.id, lessonId: t.resource && t.resource.lessonId, paper: t.paper, subject: t.englishSubject, anthology: !!t.anthology })),
        literature: (window.OnTaskPlanner.CHECKLISTS['english-literature'] || []).map(t => ({ id: t.id, lessonId: t.resource && t.resource.lessonId, paper: t.paper, subject: t.englishSubject, anthology: !!t.anthology }))
      }));
      assert.equal(engT.language.length, 26, 'English Language checklist shows 26 January trial topics');
      assert.equal(engT.literature.length, 42, 'English Literature checklist shows 42 January trial topics');
      assert.ok(engT.language.every(t => /^english-language-course-/.test(t.lessonId || '') && t.subject === 'Language'), 'every English Language checklist topic opens a Language course lesson');
      assert.ok(engT.literature.every(t => /^english-literature-course-/.test(t.lessonId || '') && t.subject === 'Literature'), 'every English Literature checklist topic opens a Literature course lesson');
      assert.ok(engT.language.some(t => t.paper === 1) && engT.language.some(t => t.paper === 2) && engT.language.some(t => t.paper === 3), 'English Language checklist marks Papers 1, 2 and 3');
      assert.ok(engT.literature.some(t => t.paper === 1) && engT.literature.some(t => t.paper === 2), 'English Literature checklist marks Papers 1 and 2');
      assert.ok(engT.language.some(t => t.anthology) && engT.literature.some(t => t.anthology), 'English checklists mark anthology topics');
      const engSnap = await eng2Page.evaluate(async () => await window.ontask.getSnapshot());
      const engBlocks = engSnap.derived.planner.blocks.filter(b => b.kind === 'exam' && (b.subject === 'english-language' || b.subject === 'english-literature'));
      const langBlocks = engBlocks.filter(b => b.subject === 'english-language');
      const litBlocks = engBlocks.filter(b => b.subject === 'english-literature');
      assert.ok(langBlocks.length >= 26, 'English Language blocks scheduled, got ' + langBlocks.length);
      assert.ok(litBlocks.length >= 42, 'English Literature blocks scheduled, got ' + litBlocks.length);
      assert.ok(langBlocks.every(b => /^english-language-course-/.test(b.resource.lessonId || '') && /Edexcel IGCSE English Language A 4EA1/.test(b.checklistNote || '') && /Paper [123]/.test(b.checklistNote || '') && /January trial list/.test(b.checklistNote || '')), 'every Language block opens a Language course lesson and shows board, paper and January trial note');
      assert.ok(litBlocks.every(b => /^english-literature-course-/.test(b.resource.lessonId || '') && /Edexcel IGCSE English Literature 4ET1/.test(b.checklistNote || '') && /Paper [12]/.test(b.checklistNote || '') && /January trial list/.test(b.checklistNote || '')), 'every Literature block opens a Literature course lesson and shows board, paper and January trial note');
      assert.ok(engT.language.every(t => langBlocks.some(b => b.topicId === t.id)), 'every English Language checklist topic is scheduled');
      assert.ok(engT.literature.every(t => litBlocks.some(b => b.topicId === t.id)), 'every English Literature checklist topic is scheduled');
      const block = langBlocks.find(b => b.topicId === 'enla-p1-adichie') || langBlocks[0];
      await eng2Page.locator('[data-action="plannerStartBlock"][data-block-id="' + block.id + '"]').scrollIntoViewIfNeeded();
      await click(eng2Page, '[data-action="plannerStartBlock"][data-block-id="' + block.id + '"]');
      await eng2Page.waitForSelector('.lesson-lock', { timeout: 12000 });
      await waitText(eng2Page, 'Question 1 of');
      const engActive = await eng2Page.evaluate(async () => await window.ontask.getSnapshot());
      assert.equal(engActive.activeLesson.lesson.id, block.resource.lessonId, 'planner English block opened the exact English lesson');
      const engPlanMeta = await eng2Page.locator('.ll-meta').innerText();
      assert.match(engPlanMeta, /Paper 1/, 'English planner lock shows Paper 1');
      assert.match(engPlanMeta, /Language/, 'English planner lock shows the Language badge');
      assert.match(engPlanMeta, /4EA1\/01-A/, 'English planner lock shows spec reference');
      assert.match(engPlanMeta, /January trial list/, 'English planner lock shows January trial tag');
      await shot(eng2Page, '112-english-planner-lock');
      assert.deepEqual(eng2Errors, []);
    } finally { await eng2App.close(); }
  });

  await test('FSMQ Additional Maths course: library filter and badges, 320 px lock layout, planner checklist and blocks open mastery lessons', async () => {
    const { app: fApp, page: fPage, errors: fErrors } = await launch({ seed: true });
    try {
      await waitText(fPage, 'An Inspector Calls');
      await click(fPage, '[data-action="go"][data-view="lessons"]');
      await waitText(fPage, 'Lesson library');
      await waitText(fPage, '1386 built-in lessons work offline');
      await waitText(fPage, 'across 18 subjects plus FSMQ Additional Maths');
      await fPage.selectOption('.lesson-subject-select', 'fsmq');
      await fPage.waitForSelector('.lesson-card[data-lesson-id="fsmq-algebra-notation"]', { timeout: 10000 });
      assert.equal(await fPage.locator('.lesson-card[data-lesson-id^="fsmq-"]').count(), 128, 'FSMQ filter shows all 128 course lessons');
      assert.match(await fPage.locator('.lesson-card[data-lesson-id="fsmq-algebra-notation"]').innerText(), /FSMQ Level 3/i, 'FSMQ Level 3 label on card');
      assert.match(await fPage.locator('.lesson-card[data-lesson-id="fsmq-algebra-notation"]').innerText(), /AL1/, 'spec code on FSMQ card');
      assert.match(await fPage.locator('.lesson-card[data-lesson-id="fsmq-algebra-notation"]').innerText(), /Foundation/, 'Foundation difficulty on FSMQ card');
      assert.match(await fPage.locator('.lesson-card[data-lesson-id="fsmq-data-sampling"]').innerText(), /Beyond 6993 · optional enrichment/, 'Beyond 6993 badge on optional lesson');
      assert.match(await fPage.locator('.lesson-card[data-lesson-id="fsmq-hypothesis-testing-basics"]').innerText(), /Stretch/, 'Stretch difficulty on optional lesson');
      await shot(fPage, '101-fsmq-library');
      await fPage.locator('.lesson-card[data-lesson-id="fsmq-factorising-common-difference-squares"]').scrollIntoViewIfNeeded();
      await click(fPage, '.lesson-card[data-lesson-id="fsmq-factorising-common-difference-squares"]');
      await fPage.waitForSelector('.lesson-lock', { timeout: 12000 });
      await waitText(fPage, 'Question 1 of');
      assert.match(await fPage.locator('.ll-subject').innerText(), /FSMQ Level 3/i, 'FSMQ lock shows FSMQ Level 3');
      assert.match(await fPage.locator('.ll-meta').innerText(), /AL4/, 'FSMQ lock shows spec point');
      assert.match(await fPage.locator('.ll-meta').innerText(), /Foundation/, 'FSMQ lock shows difficulty');
      await shot(fPage, '102-fsmq-lock');
      await resize(fApp, 320, 700);
      await fPage.waitForTimeout(350);
      await noHorizontalOverflow(fPage, '320/fsmq-lock');
      assert.deepEqual(fErrors, []);
      await fApp.close();
      const { app: f2App, page: f2Page, errors: f2Errors } = await launch({ seed: true });
      try {
        await waitText(f2Page, 'An Inspector Calls');
        await click(f2Page, '[data-action="go"][data-view="planner"]');
        await waitText(f2Page, 'Topic checklists');
        await waitText(f2Page, 'FSMQ 6993');
        await waitText(f2Page, 'FSMQ: algebra');
        const fSnap = await f2Page.evaluate(async () => await window.ontask.getSnapshot());
        const fBlocks = fSnap.derived.planner.blocks.filter(b => b.kind === 'exam' && b.subject === 'maths' && /^fsmq-/.test(b.topicId || ''));
        assert.ok(fBlocks.length >= 7, 'FSMQ blocks scheduled, got ' + fBlocks.length);
        assert.ok(fBlocks.every(b => /^fsmq-/.test(b.resource.lessonId || '')), 'every planned FSMQ block opens an FSMQ course lesson');
        assert.ok(fBlocks.every(b => /FSMQ Additional Maths 6993/.test(b.checklistNote || '')), 'every FSMQ block shows its checklist note');
        const block = fBlocks.find(b => b.topicId === 'fsmq-algebra') || fBlocks[0];
        await f2Page.locator('[data-action="plannerStartBlock"][data-block-id="' + block.id + '"]').scrollIntoViewIfNeeded();
        await click(f2Page, '[data-action="plannerStartBlock"][data-block-id="' + block.id + '"]');
        await f2Page.waitForSelector('.lesson-lock', { timeout: 12000 });
        await waitText(f2Page, 'Question 1 of');
        const fActive = await f2Page.evaluate(async () => await window.ontask.getSnapshot());
        assert.equal(fActive.activeLesson.lesson.id, block.resource.lessonId, 'planner FSMQ block opened the exact FSMQ lesson');
        assert.match(await f2Page.locator('.ll-meta').innerText(), /AL\d+|EN\d+|CG\d+|PT\d+|CA\d+|NM\d+|EL\d+/, 'FSMQ lock shows spec point');
        assert.match(await f2Page.locator('.ll-meta').innerText(), /Foundation|Core|Stretch/, 'FSMQ lock shows difficulty');
        await shot(f2Page, '103-fsmq-planner-lock');
        assert.deepEqual(f2Errors, []);
      } finally { await f2App.close(); }
    } finally { try { await fApp.close(); } catch (e) {} }
  });

  await test('Maths 4MA1 Higher course: library filter and badges, notation at 360/320 px, checked lesson in each section, rich teach-back and real past paper lesson', async () => {
    const { app: mApp, page: mPage, errors: mErrors } = await launch({ seed: true });
    const zeroErrors = () => assert.deepEqual(mErrors, []);
    try {
      await waitText(mPage, 'An Inspector Calls');
      await click(mPage, '[data-action="go"][data-view="lessons"]');
      await waitText(mPage, 'Lesson library');
      await waitText(mPage, '1386 built-in lessons work offline');
      await mPage.selectOption('.lesson-subject-select', 'maths');
      await mPage.waitForSelector('.lesson-card[data-lesson-id="maths4ma1-differentiation-powers"]', { timeout: 10000 });
      assert.equal(await mPage.locator('.lesson-card[data-lesson-id^="maths4ma1-"]').count(), 128, 'Maths filter shows all 128 4MA1 Higher lessons');
      const richCard = await mPage.locator('.lesson-card[data-lesson-id="maths4ma1-differentiation-powers"]').innerText();
      assert.match(richCard, /4MA1 Higher/, '4MA1 Higher badge on card');
      assert.match(richCard, /Paper 1H \/ 2H/, 'Paper 1H / 2H badge on card');
      assert.match(richCard, /Higher tier only/, 'Higher tier only badge on card');
      assert.match(richCard, /Rich teaching/, 'Rich teaching badge on card');
      assert.match(richCard, /3\.4/, 'spec reference on card');
      assert.match(richCard, /IGCSE Higher/i, 'level label on card');
      const vecCard = await mPage.locator('.lesson-card[data-lesson-id="maths4ma1-column-vectors"]').innerText();
      assert.match(vecCard, /Higher tier only/, 'vectors card marks Higher tier only');
      await mPage.locator('.lesson-card[data-lesson-id="maths4ma1-differentiation-powers"]').scrollIntoViewIfNeeded();
      await mPage.waitForTimeout(200);
      await shot(mPage, '120-maths4ma1-library');
      // Direct renderer check for fraction, root, vector, column-vector, index and inequality notation.
      const parserHtml = await mPage.evaluate(() => {
        const bs = String.fromCharCode(92);
        return mathHtml(bs + 'frac{1}{2} + ' + bs + 'sqrt{3} + ' + bs + 'vec{AB} = ' + bs + 'colvec{3}{-2} and x^2 <= 4');
      });
      assert.match(parserHtml, /class="m-frac"/, 'fraction renderer');
      assert.match(parserHtml, /class="m-sqrt"/, 'root renderer');
      assert.match(parserHtml, /class="m-vec"/, 'vector arrow renderer');
      assert.match(parserHtml, /class="m-colvec"/, 'column vector renderer');
      assert.match(parserHtml, /<sup>2<\/sup>/, 'superscript renderer');
      assert.match(parserHtml, /&lt;=/, 'inequality text is escaped safely');

      const sections = [
        { id: 'maths4ma1-surds-and-rationalising', title: /surds/i, spec: /1\.4/, rich: true },
        { id: 'maths4ma1-algebraic-proportion-construction', title: /proportion/i, spec: /2\.5/, rich: false },
        { id: 'maths4ma1-simultaneous-linear-quadratic', title: /simultaneous/i, spec: /2\.6/, rich: true },
        { id: 'maths4ma1-inverse-functions', title: /inverse functions/i, spec: /3\.2/, rich: true },
        { id: 'maths4ma1-graph-transformations', title: /transformations/i, spec: /3\.3/, rich: true },
        { id: 'maths4ma1-3d-pythagoras-and-trigonometry', title: /3D/i, spec: /4\.8/, rich: true },
        { id: 'maths4ma1-geometric-vectors-proof', title: /vector/i, spec: /5\.1/, rich: true },
        { id: 'maths4ma1-differentiation-powers', title: /differentiat/i, spec: /3\.4/, rich: true },
        { id: 'maths4ma1-conditional-probability-trees', title: /conditional probability/i, spec: /6\.3/, rich: true }
      ];
      async function startMaths(id, opts) {
        await mPage.evaluate(async ({ lessonId, restart }) => {
          const pre = await window.ontask.getSnapshot();
          if (pre.activeLesson) throw new Error('another lesson is still active before ' + lessonId);
          await window.ontask.startLesson({ lessonId: lessonId, restart: !!restart });
        }, { lessonId: id, restart: !!(opts && opts.restart) });
        await mPage.waitForSelector('.lesson-lock', { timeout: 12000 });
        await waitText(mPage, 'Question 1 of');
      }
      async function endMathsEarly() {
        await click(mPage, '.ll-end-link');
        await mPage.waitForSelector('.lock-dialog');
        await click(mPage, '[data-action="lockOpenUnlock"]');
        await mPage.waitForSelector('#unlock-code');
        await fill(mPage, '#unlock-code', CODE);
        await click(mPage, 'form[data-form="unlockSession"] button[type="submit"]');
        await mPage.waitForSelector('.lessons-page', { timeout: 10000 });
        await mPage.waitForTimeout(250);
      }
      let firstFadedChecked = false;
      for (const item of sections) {
        await startMaths(item.id);
        assert.match(await mPage.locator('.ll-title').innerText(), item.title, item.id + ' lesson title');
        const meta = await mPage.locator('.ll-meta').innerText();
        assert.match(meta, /4MA1 Higher/, item.id + ' lock shows 4MA1 Higher');
        assert.match(meta, /Paper 1H \/ 2H/, item.id + ' lock shows Paper 1H / 2H');
        assert.match(meta, /Higher tier only/, item.id + ' lock shows Higher tier only');
        assert.match(meta, item.spec, item.id + ' lock shows spec reference');
        assert.match(meta, /Foundation|Core|Stretch/, item.id + ' lock shows difficulty band');
        assert.match(await mPage.locator('.ll-subject').innerText(), /Mathematics/i, item.id + ' subject');
        assert.match(await mPage.locator('.ll-subject').innerText(), /IGCSE Higher/i, item.id + ' level');
        const teachText = await mPage.locator('.ll-card.ll-teach').innerText();
        assert.ok(teachText.length > 120, item.id + ' has real teaching text');
        assert.ok(!/\\frac|\\vec|\\colvec|\\sqrt/.test(teachText), item.id + ' has no raw LaTeX-style macros visible');
        if (item.rich) {
          assert.equal(await mPage.locator('.rich-ways').count(), 1, item.id + ' shows rich explanation styles');
          assert.ok(await mPage.locator('.rich-ways .rich-way').count() >= 3, item.id + ' has analogy, method and picture');
          assert.ok(await mPage.locator('.rich-ways svg').count() >= 1, item.id + ' picture style draws a diagram');
          assert.equal(await mPage.locator('.rich-faded').count(), 1, item.id + ' shows a faded example');
          if (!firstFadedChecked) {
            await click(mPage, '.rich-faded > summary');
            const faded = await mPage.evaluate(async () => {
              const p = (await window.ontask.getSnapshot()).activeLesson;
              return p.lesson.steps[0].faded;
            });
            await fill(mPage, '#rich-faded-input', String(faded.answer));
            await click(mPage, 'form[data-form="richFaded"] button[type="submit"]');
            await mPage.waitForSelector('.rich-faded-result.is-ok', { timeout: 6000 });
            assert.match(await mPage.locator('.rich-faded-result').innerText(), /Faded example complete/i, 'faded example checks the answer');
            firstFadedChecked = true;
          }
        }
        // Move to the first question and confirm the question renders with no raw macros.
        await click(mPage, '[data-action="lessonAdvance"]');
        await mPage.waitForSelector('.ll-question-prompt', { timeout: 8000 });
        const prompt = await mPage.locator('.ll-question-prompt').innerText();
        assert.ok(prompt.length > 3, item.id + ' first question prompt renders');
        assert.ok(!/\\frac|\\vec|\\colvec|\\sqrt/.test(prompt), item.id + ' question prompt has no raw macros');
        await endMathsEarly();
      }
      assert.ok(firstFadedChecked, 'rich faded example was checked');

      // Notation screenshots at 360 px and 320 px, including real vector and surd/trig/inequality prompts.
      const shots = [
        { id: 'maths4ma1-column-vectors', key: 'vectors', label: 'column vectors' },
        { id: 'maths4ma1-surds-and-rationalising', key: 'surds', label: 'surds' },
        { id: 'maths4ma1-quadratic-inequalities', key: 'inequalities', label: 'quadratic inequalities' },
        { id: 'maths4ma1-fraction-operations', key: 'fractions', label: 'fractions' },
        { id: 'maths4ma1-trig-ratios-right-triangles', key: 'trig', label: 'trigonometry' }
      ];
      for (const s of shots) {
        await startMaths(s.id, { restart: true });
        await resize(mApp, 360, 760);
        await mPage.waitForTimeout(300);
        await mPage.locator('.ll-card.ll-teach').scrollIntoViewIfNeeded();
        await mPage.waitForTimeout(200);
        await noHorizontalOverflow(mPage, '360/' + s.key);
        if (s.key === 'vectors') assert.ok(await mPage.locator('.m-colvec').count() >= 1, 'column vectors render at 360 px');
        if (s.key === 'inequalities') assert.ok(await mPage.locator('.ll-card.ll-teach').innerText().then(t => /[<>]|≤|≥/.test(t)), 'inequality signs render');
        if (s.key === 'fractions') assert.match(await mPage.locator('.ll-card.ll-teach').innerText(), /\d+/ , 'fraction lesson text renders');
        if (s.key === 'trig') assert.match(await mPage.locator('.ll-card.ll-teach').innerText(), /sin|cos|tan|θ/, 'trig functions render');
        await shot(mPage, '121-maths4ma1-' + s.key + '-360');
        await resize(mApp, 320, 700);
        await mPage.waitForTimeout(300);
        await mPage.locator('.ll-card.ll-teach').scrollIntoViewIfNeeded();
        await mPage.waitForTimeout(200);
        await noHorizontalOverflow(mPage, '320/' + s.key);
        if (s.key === 'vectors') assert.ok(await mPage.locator('.m-colvec').count() >= 1, 'column vectors render at 320 px');
        if (s.key === 'trig') assert.match(await mPage.locator('.ll-card.ll-teach').innerText(), /sin|cos|tan|θ/, 'trig functions render at 320 px');
        await shot(mPage, '122-maths4ma1-' + s.key + '-320');
        await resize(mApp, 1320, 880);
        await endMathsEarly();
      }

      // Full rich lesson with real past paper question(s): complete it, check teach-back and Real past paper.
      await resize(mApp, 1320, 880);
      await startMaths('maths4ma1-simultaneous-linear-quadratic', { restart: true });
      let teachBackChecked = false, sawRealPP = false;
      let guard = 0;
      while (guard++ < 300) {
        const cur = await lessonCurrent(mPage);
        if (!cur) throw new Error('Maths rich lesson ended unexpectedly');
        if (cur.stage === 'done') break;
        if (cur.stage === 'teach') { await click(mPage, '[data-action="lessonAdvance"]'); continue; }
        if (cur.stage === 'recap') {
          await mPage.waitForSelector('.rich-teachback', { timeout: 8000 });
          const points = await mPage.evaluate(async () => (await window.ontask.getSnapshot()).activeLesson.lesson.teachBack || []);
          await fill(mPage, '#rich-teachback-input', 'My explanation: ' + points.join('; '));
          await click(mPage, 'form[data-form="richTeachBack"] button[type="submit"]');
          await mPage.waitForSelector('.rich-teachback-result.is-ok', { timeout: 6000 });
          assert.match(await mPage.locator('.rich-teachback-result').innerText(), /Teach-back complete/i, 'teach-back checks key ideas');
          teachBackChecked = true;
          await shot(mPage, '125-maths4ma1-rich-teachback');
          await click(mPage, '[data-action="lessonAdvance"]');
          continue;
        }
        if (cur.stage === 'question' || cur.stage === 'final') { await answerLessonQuestion(mPage, cur.q, 'right'); continue; }
        if (cur.stage === 'feedback' || cur.stage === 'finalFeedback') { await click(mPage, '[data-action="lessonAdvance"]'); continue; }
        if (cur.stage === 'pastpaper') {
          if (!sawRealPP) {
            assert.equal(await mPage.locator('.pp-card[data-past-paper="real"]').count(), 1, 'Maths lesson shows a real past paper question');
            await waitText(mPage, 'Real past paper');
            assert.ok(!/Not a past paper/.test(await mPage.locator('.pp-card').innerText()), 'real question is not labelled Not a past paper');
            await shot(mPage, '126-maths4ma1-real-past-paper');
            sawRealPP = true;
          }
          if (!cur.pastPaper || !cur.pastPaper.attempted) { await submitPastPaperAttempt(mPage); continue; }
          await click(mPage, '.pp-card [data-action="lessonAdvance"]');
          await mPage.waitForTimeout(180);
          continue;
        }
        throw new Error('unexpected Maths lesson stage: ' + cur.stage);
      }
      await mPage.waitForSelector('.ll-done', { timeout: 10000 });
      assert.ok(teachBackChecked, 'rich teach-back was checked');
      assert.ok(sawRealPP, 'real past paper question was seen');
      const doneText = await mPage.locator('.ll-done').innerText();
      assert.match(doneText, /Past paper questions/, 'done screen lists past paper questions');
      assert.match(doneText, /Real past paper/, 'done screen marks the real past paper question');
      await shot(mPage, '127-maths4ma1-done');
      zeroErrors();
    } finally { await mApp.close(); }
  });

  await test('CS 8525 course: library filter and badges, C# code and tables at 360/320 px, checked lesson in each section, rich teach-back and real past paper lesson', async () => {
    const { app: cApp, page: cPage, errors: cErrors } = await launch({ seed: true });
    const zeroErrors = () => assert.deepEqual(cErrors, []);
    try {
      await waitText(cPage, 'An Inspector Calls');
      await click(cPage, '[data-action="go"][data-view="lessons"]');
      await waitText(cPage, 'Lesson library');
      await waitText(cPage, '1386 built-in lessons work offline');
      await cPage.selectOption('.lesson-subject-select', 'computer-science');
      await cPage.waitForSelector('.lesson-card[data-lesson-id="cs8525-binary-search"]', { timeout: 10000 });
      assert.equal(await cPage.locator('.lesson-card[data-lesson-id^="cs8525-"]').count(), 128, 'CS filter shows all 128 AQA 8525 lessons');
      const richCard = await cPage.locator('.lesson-card[data-lesson-id="cs8525-binary-search"]').innerText();
      assert.match(richCard, /AQA 8525A/, 'AQA 8525A badge on card');
      assert.match(richCard, /Paper 1 · C#/, 'Paper 1 C# badge on card');
      assert.match(richCard, /Rich teaching/, 'Rich teaching badge on card');
      assert.match(richCard, /Spec 3\.1\.3/, 'spec reference on card');
      assert.match(richCard, /GCSE 9-1/i, 'level label on card');
      const p2Card = await cPage.locator('.lesson-card[data-lesson-id="cs8525-fetch-execute-cycle"]').innerText();
      assert.match(p2Card, /Paper 2/, 'Paper 2 badge on card');
      assert.match(p2Card, /Core/, 'difficulty band on card');
      await cPage.locator('.lesson-card[data-lesson-id="cs8525-binary-search"]').scrollIntoViewIfNeeded();
      await cPage.waitForTimeout(200);
      await shot(cPage, '120-cs8525-library');
      // Direct renderer check: C# code block, table, no raw fence or pipe markup, HTML escaped.
      const csParserHtml = await cPage.evaluate(() => csHtml('```csharp\nConsole.WriteLine("<hi> & bye");\n```\n\n| A | B |\n| --- | --- |\n| 1 | 2 |'));
      assert.match(csParserHtml, /class="cs-code lang-csharp"/, 'C# code block renderer');
      assert.match(csParserHtml, /&lt;hi&gt; &amp; bye/, 'code text is escaped safely');
      assert.match(csParserHtml, /class="cs-table"/, 'table renderer');
      assert.match(csParserHtml, /<thead><tr><th>A<\/th><th>B<\/th><\/tr><\/thead>/, 'table header');
      assert.ok(!/```|\| --- \|/.test(csParserHtml), 'no raw fence or table markup visible');
      assert.ok(!/<hi>/.test(csParserHtml), 'raw HTML is escaped');

      const sections = [
        { id: 'cs8525-binary-search', title: /binary search/i, spec: /3\.1\.3/, rich: true },
        { id: 'cs8525-nested-selection-iteration', title: /nested/i, spec: /3\.2\.2/, rich: true, code: true },
        { id: 'cs8525-binary-addition', title: /binary addition/i, spec: /3\.3\.4/, rich: true },
        { id: 'cs8525-fetch-execute-cycle', title: /fetch-decode-execute|fetch/i, spec: /3\.4\.5/, rich: true },
        { id: 'cs8525-tcp-ip-model', title: /TCP\/IP/i, spec: /3\.5/, rich: true },
        { id: 'cs8525-malware-virus-trojan-spyware', title: /malware/i, spec: /3\.6\.2\.2/, rich: true },
        { id: 'cs8525-sql-delete', title: /DELETE/i, spec: /3\.7\.2/, rich: false, code: true },
        { id: 'cs8525-environmental-impacts-e-waste', title: /environmental/i, spec: /3\.8/, rich: true }
      ];
      async function startCs(id, opts) {
        await cPage.evaluate(async ({ lessonId, restart }) => {
          const pre = await window.ontask.getSnapshot();
          if (pre.activeLesson) throw new Error('another lesson is still active before ' + lessonId);
          await window.ontask.startLesson({ lessonId: lessonId, restart: !!restart });
        }, { lessonId: id, restart: !!(opts && opts.restart) });
        await cPage.waitForSelector('.lesson-lock', { timeout: 12000 });
        await waitText(cPage, 'Question 1 of');
      }
      async function endCsEarly() {
        await click(cPage, '.ll-end-link');
        await cPage.waitForSelector('.lock-dialog');
        await click(cPage, '[data-action="lockOpenUnlock"]');
        await cPage.waitForSelector('#unlock-code');
        await fill(cPage, '#unlock-code', CODE);
        await click(cPage, 'form[data-form="unlockSession"] button[type="submit"]');
        await cPage.waitForSelector('.lessons-page', { timeout: 10000 });
        await cPage.waitForTimeout(250);
      }
      let firstFadedChecked = false;
      for (const item of sections) {
        await startCs(item.id);
        assert.match(await cPage.locator('.ll-title').innerText(), item.title, item.id + ' lesson title');
        const meta = await cPage.locator('.ll-meta').innerText();
        assert.match(meta, /AQA 8525A/, item.id + ' lock shows AQA 8525A');
        assert.match(meta, /Paper [12]/, item.id + ' lock shows paper label');
        assert.match(meta, item.spec, item.id + ' lock shows spec reference');
        assert.match(meta, /Foundation|Core|Stretch/, item.id + ' lock shows difficulty band');
        assert.match(await cPage.locator('.ll-subject').innerText(), /Computer Science/i, item.id + ' subject');
        assert.match(await cPage.locator('.ll-subject').innerText(), /GCSE 9-1/i, item.id + ' level');
        const teachText = await cPage.locator('.ll-card.ll-teach').innerText();
        assert.ok(teachText.length > 120, item.id + ' has real teaching text');
        assert.ok(!/```|\| --- \|/.test(teachText), item.id + ' has no raw markdown fence or table markup visible');
        if (item.code) assert.ok(await cPage.locator('.ll-card.ll-teach .cs-code').count() >= 1, item.id + ' renders a C# code block');
        if (item.rich) {
          assert.equal(await cPage.locator('.rich-ways').count(), 1, item.id + ' shows rich explanation styles');
          assert.ok(await cPage.locator('.rich-ways .rich-way').count() >= 3, item.id + ' has analogy, method and formal');
          assert.equal(await cPage.locator('.rich-faded').count(), 1, item.id + ' shows a faded example');
          if (!firstFadedChecked) {
            await click(cPage, '.rich-faded > summary');
            const faded = await cPage.evaluate(async () => {
              const p = (await window.ontask.getSnapshot()).activeLesson;
              return p.lesson.steps[0].faded;
            });
            await fill(cPage, '#rich-faded-input', String(faded.answer));
            await click(cPage, 'form[data-form="richFaded"] button[type="submit"]');
            await cPage.waitForSelector('.rich-faded-result.is-ok', { timeout: 6000 });
            assert.match(await cPage.locator('.rich-faded-result').innerText(), /Faded example complete/i, 'faded example checks the answer');
            firstFadedChecked = true;
          }
        } else {
          assert.equal(await cPage.locator('.rich-ways').count(), 0, item.id + ' non-rich lesson has no rich box');
        }
        await click(cPage, '[data-action="lessonAdvance"]');
        await cPage.waitForSelector('.ll-question-prompt', { timeout: 8000 });
        const prompt = await cPage.locator('.ll-question-prompt').innerText();
        assert.ok(prompt.length > 3, item.id + ' first question prompt renders');
        assert.ok(!/```|\| --- \|/.test(prompt), item.id + ' question prompt has no raw markdown');
        await endCsEarly();
      }
      assert.ok(firstFadedChecked, 'rich CS faded example was checked');

      // Code and table snippets at 360 px and 320 px: C# code, SQL code and a truth/addition table.
      const codeShots = [
        { id: 'cs8525-nested-selection-iteration', key: 'csharp', sel: '.cs-code', label: 'C# code' },
        { id: 'cs8525-sql-delete', key: 'sql', sel: '.cs-code', label: 'SQL code' }
      ];
      for (const s of codeShots) {
        await startCs(s.id, { restart: true });
        await resize(cApp, 360, 760);
        await cPage.waitForTimeout(300);
        await cPage.locator('.ll-card.ll-teach').scrollIntoViewIfNeeded();
        await cPage.waitForTimeout(200);
        await noHorizontalOverflow(cPage, '360/' + s.key);
        assert.ok(await cPage.locator('.ll-card.ll-teach ' + s.sel).count() >= 1, s.key + ' renders ' + s.label + ' at 360 px');
        const codeAt360 = await cPage.locator('.ll-card.ll-teach ' + s.sel).first().innerText();
        assert.ok(codeAt360.length > 10 && !/```/.test(codeAt360), s.key + ' code text is clean at 360 px');
        await shot(cPage, '128-cs8525-' + s.key + '-360');
        await resize(cApp, 320, 700);
        await cPage.waitForTimeout(300);
        await cPage.locator('.ll-card.ll-teach').scrollIntoViewIfNeeded();
        await cPage.waitForTimeout(200);
        await noHorizontalOverflow(cPage, '320/' + s.key);
        assert.ok(await cPage.locator('.ll-card.ll-teach ' + s.sel).count() >= 1, s.key + ' renders ' + s.label + ' at 320 px');
        await shot(cPage, '129-cs8525-' + s.key + '-320');
        await resize(cApp, 1320, 880);
        await endCsEarly();
      }
      // Table lesson: XOR truth table renders in the teach card at step 1.
      await startCs('cs8525-xor-gate-truth-table', { restart: true });
      await cPage.waitForSelector('.ll-card.ll-teach .cs-table', { timeout: 8000 });
      for (const w of [360, 320]) {
        await resize(cApp, w, w === 360 ? 760 : 700);
        await cPage.waitForTimeout(300);
        await cPage.locator('.ll-card.ll-teach').scrollIntoViewIfNeeded();
        await cPage.waitForTimeout(200);
        await noHorizontalOverflow(cPage, w + '/table');
        assert.ok(await cPage.locator('.ll-card.ll-teach .cs-table-wrap').count() >= 1, 'table wrapper renders at ' + w + ' px');
        assert.ok(await cPage.locator('.ll-card.ll-teach .cs-table th').count() >= 2, 'table headers render at ' + w + ' px');
        const tableText = await cPage.locator('.ll-card.ll-teach').innerText();
        assert.ok(!/\| --- \|/.test(tableText), 'no raw table markup at ' + w + ' px');
        assert.match(tableText, /XOR truth table/i, 'truth table title visible at ' + w + ' px');
        await shot(cPage, (w === 360 ? '128' : '129') + '-cs8525-table-' + w);
      }
      await resize(cApp, 1320, 880);
      await endCsEarly();

      // Full rich lesson with real AQA/OCR past paper question: complete it, check teach-back and Real past paper.
      await resize(cApp, 1320, 880);
      await startCs('cs8525-binary-search', { restart: true });
      let teachBackChecked = false, sawRealPP = false;
      let guard = 0;
      while (guard++ < 300) {
        const cur = await lessonCurrent(cPage);
        if (!cur) throw new Error('CS rich lesson ended unexpectedly');
        if (cur.stage === 'done') break;
        if (cur.stage === 'teach') { await click(cPage, '[data-action="lessonAdvance"]'); continue; }
        if (cur.stage === 'recap') {
          await cPage.waitForSelector('.rich-teachback', { timeout: 8000 });
          const points = await cPage.evaluate(async () => (await window.ontask.getSnapshot()).activeLesson.lesson.teachBack || []);
          await fill(cPage, '#rich-teachback-input', 'My explanation: ' + points.join('; '));
          await click(cPage, 'form[data-form="richTeachBack"] button[type="submit"]');
          await cPage.waitForSelector('.rich-teachback-result.is-ok', { timeout: 6000 });
          assert.match(await cPage.locator('.rich-teachback-result').innerText(), /Teach-back complete/i, 'teach-back checks key ideas');
          teachBackChecked = true;
          await shot(cPage, '130-cs8525-rich-teachback');
          await click(cPage, '[data-action="lessonAdvance"]');
          continue;
        }
        if (cur.stage === 'question' || cur.stage === 'final') { await answerLessonQuestion(cPage, cur.q, 'right'); continue; }
        if (cur.stage === 'feedback' || cur.stage === 'finalFeedback') { await click(cPage, '[data-action="lessonAdvance"]'); continue; }
        if (cur.stage === 'pastpaper') {
          if (!sawRealPP) {
            assert.equal(await cPage.locator('.pp-card[data-past-paper="real"]').count(), 1, 'CS lesson shows a real past paper question');
            await waitText(cPage, 'Real past paper');
            assert.ok(!/Not a past paper/.test(await cPage.locator('.pp-card').innerText()), 'real question is not labelled Not a past paper');
            await shot(cPage, '131-cs8525-real-past-paper');
            sawRealPP = true;
          }
          if (!cur.pastPaper || !cur.pastPaper.attempted) { await submitPastPaperAttempt(cPage); continue; }
          await click(cPage, '.pp-card [data-action="lessonAdvance"]');
          await cPage.waitForTimeout(180);
          continue;
        }
        throw new Error('unexpected CS lesson stage: ' + cur.stage);
      }
      await cPage.waitForSelector('.ll-done', { timeout: 10000 });
      assert.ok(teachBackChecked, 'rich CS teach-back was checked');
      assert.ok(sawRealPP, 'real CS past paper question was seen');
      const doneText = await cPage.locator('.ll-done').innerText();
      assert.match(doneText, /Past paper questions/, 'done screen lists past paper questions');
      assert.match(doneText, /Real past paper/, 'done screen marks the real past paper question');
      assert.match(doneText, /\d+ of \d+ attempted/i, 'done screen shows numeric attempted count');
      const ppNoteText = await cPage.locator('.ll-pp-note').innerText();
      assert.match(ppNoteText, /\d+ of \d+ done/i, 'progress path note shows numeric done count');
      assert.ok(!/true of/.test(ppNoteText), 'progress path note does not show boolean true as the done count');
      assert.ok(!/true of/.test(doneText), 'done screen does not show boolean true as the attempted count');
      assert.ok(!/0 \/ 0 marks/.test(doneText), 'done screen shows real mark-scheme marks, not 0 / 0');
      await shot(cPage, '132-cs8525-done');
      zeroErrors();
    } finally { await cApp.close(); }
  });

  await test('DT 8552 course: library filter and badges, checked lesson in each section, robot NEA, rich teach-back, 320 px layout and real AQA 8552 past paper step', async () => {
    const { app: dApp, page: dPage, errors: dErrors } = await launch({ seed: true });
    const zeroErrors = () => assert.deepEqual(dErrors, []);
    try {
      await waitText(dPage, 'An Inspector Calls');
      await click(dPage, '[data-action="go"][data-view="lessons"]');
      await waitText(dPage, 'Lesson library');
      await waitText(dPage, '1386 built-in lessons work offline');
      await dPage.selectOption('.lesson-subject-select', 'design-technology');
      await dPage.waitForSelector('.lesson-card[data-lesson-id="dt8552-tolerances"]', { timeout: 10000 });
      assert.equal(await dPage.locator('.lesson-card[data-lesson-id^="dt8552-"]').count(), 112, 'DT filter shows all 112 AQA 8552 lessons');
      const richCard = await dPage.locator('.lesson-card[data-lesson-id="dt8552-tolerances"]').innerText();
      assert.match(richCard, /AQA 8552/, 'AQA 8552 badge on card');
      assert.match(richCard, /Paper 1 · 8552/, 'Paper 1 8552 badge on card');
      assert.match(richCard, /Rich teaching/, 'Rich teaching badge on card');
      assert.match(richCard, /Spec 3\.3\.8/, 'spec reference on card');
      assert.match(richCard, /GCSE 9-1/i, 'level label on card');
      const neaCard = await dPage.locator('.lesson-card[data-lesson-id="dt8552-robot-testing-and-evaluation"]').innerText();
      assert.match(neaCard, /NEA · 8552/, 'NEA 8552 badge on card');
      assert.match(neaCard, /Spec NEA/, 'NEA spec reference on card');
      await dPage.locator('.lesson-card[data-lesson-id="dt8552-tolerances"]').scrollIntoViewIfNeeded();
      await dPage.waitForTimeout(200);
      await shot(dPage, '133-dt8552-library');

      const sections = [
        { id: 'dt8552-energy-storage-systems', title: /energy storage/i, spec: /3\.1\.2/, paper: /Paper 1 · 8552/ },
        { id: 'dt8552-types-of-forces', title: /types of forces/i, spec: /3\.2\.2/, paper: /Paper 1 · 8552/ },
        { id: 'dt8552-tolerances', title: /tolerances/i, spec: /3\.3\.8/, paper: /Paper 1 · 8552/ },
        { id: 'dt8552-robot-control-electronics-programming', title: /control electronics/i, spec: /NEA/, paper: /NEA · 8552/ }
      ];
      async function startDt(id) {
        await dPage.evaluate(async ({ lessonId }) => {
          const pre = await window.ontask.getSnapshot();
          if (pre.activeLesson) throw new Error('another lesson is still active before ' + lessonId);
          await window.ontask.startLesson({ lessonId: lessonId });
        }, { lessonId: id });
        await dPage.waitForSelector('.lesson-lock', { timeout: 12000 });
        await waitText(dPage, 'Question 1 of');
      }
      async function endDtEarly() {
        await click(dPage, '.ll-end-link');
        await dPage.waitForSelector('.lock-dialog');
        await click(dPage, '[data-action="lockOpenUnlock"]');
        await dPage.waitForSelector('#unlock-code');
        await fill(dPage, '#unlock-code', CODE);
        await click(dPage, 'form[data-form="unlockSession"] button[type="submit"]');
        await dPage.waitForSelector('.lessons-page', { timeout: 10000 });
        await dPage.waitForTimeout(250);
      }
      let firstFadedChecked = false;
      for (const item of sections) {
        await startDt(item.id);
        assert.match(await dPage.locator('.ll-title').innerText(), item.title, item.id + ' lesson title');
        const meta = await dPage.locator('.ll-meta').innerText();
        assert.match(meta, /AQA 8552/, item.id + ' lock shows AQA 8552');
        assert.match(meta, item.paper, item.id + ' lock shows paper label');
        assert.match(meta, item.spec, item.id + ' lock shows spec reference');
        assert.match(meta, /Foundation|Core|Stretch/, item.id + ' lock shows difficulty band');
        assert.match(await dPage.locator('.ll-subject').innerText(), /Design and Technology/i, item.id + ' subject');
        assert.match(await dPage.locator('.ll-subject').innerText(), /GCSE 9-1/i, item.id + ' level');
        const teachText = await dPage.locator('.ll-card.ll-teach').innerText();
        assert.ok(teachText.length > 160, item.id + ' has real teaching text');
        assert.ok(!/```|\| --- \|/.test(teachText), item.id + ' has no raw markdown visible');
        assert.equal(await dPage.locator('.rich-ways').count(), 1, item.id + ' shows rich explanation styles');
        assert.ok(await dPage.locator('.rich-ways .rich-way').count() >= 3, item.id + ' has analogy, method and formal');
        assert.equal(await dPage.locator('.rich-faded').count(), 1, item.id + ' shows a faded example');
        if (!firstFadedChecked) {
          await click(dPage, '.rich-faded > summary');
          const faded = await dPage.evaluate(async () => {
            const p = (await window.ontask.getSnapshot()).activeLesson;
            return p.lesson.steps[0].faded;
          });
          await fill(dPage, '#rich-faded-input', String(faded.answer));
          await click(dPage, 'form[data-form="richFaded"] button[type="submit"]');
          await dPage.waitForSelector('.rich-faded-result.is-ok', { timeout: 6000 });
          assert.match(await dPage.locator('.rich-faded-result').innerText(), /Faded example complete/i, 'faded example checks the answer');
          firstFadedChecked = true;
        }
        if (item.id === 'dt8552-robot-control-electronics-programming') {
          for (const w of [360, 320]) {
            await resize(dApp, w, w === 360 ? 760 : 700);
            await dPage.waitForTimeout(300);
            await dPage.locator('.ll-card.ll-teach').scrollIntoViewIfNeeded();
            await dPage.waitForTimeout(200);
            await noHorizontalOverflow(dPage, w + '/dt8552');
            await shot(dPage, '134-dt8552-nea-' + w);
          }
          await resize(dApp, 1320, 880);
          await dPage.waitForTimeout(200);
        }
        await click(dPage, '[data-action="lessonAdvance"]');
        await dPage.waitForSelector('.ll-question-prompt', { timeout: 8000 });
        const prompt = await dPage.locator('.ll-question-prompt').innerText();
        assert.ok(prompt.length > 3, item.id + ' first question prompt renders');
        await endDtEarly();
      }
      assert.ok(firstFadedChecked, 'rich DT faded example was checked');

      // Complete a full rich lesson: teach-back, numbered questions, real AQA 8552 past paper step and summary counts.
      await resize(dApp, 1320, 880);
      await startDt('dt8552-gears-and-pulleys');
      let teachBackChecked = false, sawRealPP = false;
      let guard = 0;
      while (guard++ < 320) {
        const cur = await lessonCurrent(dPage);
        if (!cur) throw new Error('DT rich lesson ended unexpectedly');
        if (cur.stage === 'done') break;
        if (cur.stage === 'teach') { await click(dPage, '[data-action="lessonAdvance"]'); continue; }
        if (cur.stage === 'recap') {
          await dPage.waitForSelector('.rich-teachback', { timeout: 8000 });
          const points = await dPage.evaluate(async () => (await window.ontask.getSnapshot()).activeLesson.lesson.teachBack || []);
          await fill(dPage, '#rich-teachback-input', 'My explanation: ' + points.join('; '));
          await click(dPage, 'form[data-form="richTeachBack"] button[type="submit"]');
          await dPage.waitForSelector('.rich-teachback-result.is-ok', { timeout: 6000 });
          assert.match(await dPage.locator('.rich-teachback-result').innerText(), /Teach-back complete/i, 'teach-back checks key ideas');
          teachBackChecked = true;
          await shot(dPage, '135-dt8552-rich-teachback');
          await click(dPage, '[data-action="lessonAdvance"]');
          continue;
        }
        if (cur.stage === 'question' || cur.stage === 'final') { await answerLessonQuestion(dPage, cur.q, 'right'); continue; }
        if (cur.stage === 'feedback' || cur.stage === 'finalFeedback') { await click(dPage, '[data-action="lessonAdvance"]'); continue; }
        if (cur.stage === 'pastpaper') {
          if (!sawRealPP) {
            assert.equal(await dPage.locator('.pp-card[data-past-paper="real"]').count(), 1, 'DT lesson shows a real AQA 8552 past paper step');
            await waitText(dPage, 'Real past paper');
            const ppText = await dPage.locator('.pp-card').innerText();
            assert.match(ppText, /Real past paper/, 'past paper step labelled Real past paper');
            assert.match(ppText, /AQA 8552/, 'past paper step names AQA 8552');
            assert.ok(!/not a published past paper/i.test(ppText), 'real DT question is not labelled Not a past paper');
            await shot(dPage, '136-dt8552-real-past-paper');
            sawRealPP = true;
          }
          if (!cur.pastPaper || !cur.pastPaper.attempted) { await submitPastPaperAttempt(dPage); continue; }
          await click(dPage, '.pp-card [data-action="lessonAdvance"]');
          await dPage.waitForTimeout(180);
          continue;
        }
        throw new Error('unexpected DT lesson stage: ' + cur.stage);
      }
      await dPage.waitForSelector('.ll-done', { timeout: 10000 });
      assert.ok(teachBackChecked, 'rich DT teach-back was checked');
      assert.ok(sawRealPP, 'real DT AQA 8552 past paper question was seen');
      const doneText = await dPage.locator('.ll-done').innerText();
      assert.match(doneText, /Past paper questions/, 'done screen lists past paper questions');
      assert.match(doneText, /Real past paper/, 'done screen marks the real past paper questions');
      assert.match(doneText, /\d+ of \d+ attempted/i, 'done screen shows numeric attempted count');
      const ppNoteText = await dPage.locator('.ll-pp-note').innerText();
      assert.match(ppNoteText, /\d+ of \d+ done/i, 'progress path note shows numeric done count');
      assert.ok(!/true of/.test(ppNoteText), 'progress path note does not show boolean true as the done count');
      assert.ok(!/true of/.test(doneText), 'done screen does not show boolean true as the attempted count');
      assert.ok(!/0 \/ 0 marks/.test(doneText), 'done screen shows real mark-scheme marks, not 0 / 0');
      await shot(dPage, '137-dt8552-done');
      zeroErrors();
    } finally { await dApp.close(); }
  });

  await test('whiteboard: draw ink on the local page, recognise handwriting, edit misread words, send ink to Freebuff, mark point by point and save History', async () => {
    const handoffDir = tmpDir('ontask-handoff-');
    const { app: wApp, page: wPage, errors: wErrors } = await launch({ seed: true, env: { ONTASK_HANDOFF_DIR: handoffDir } });
    try {
      await waitText(wPage, 'An Inspector Calls');
      await wPage.evaluate(() => window.ontask.startLesson({ topic: 'biology gas exchange six mark', level: 'GCSE' }));
      await wPage.waitForSelector('.lesson-lock', { timeout: 12000 });
      await waitText(wPage, 'Gas exchange');
      let guard = 0;
      while (guard++ < 25) {
        const cur = await lessonCurrent(wPage);
        if (!cur) throw new Error('lesson ended before the final check');
        if (cur.stage === 'final') break;
        if (cur.stage === 'teach' || cur.stage === 'recap' || cur.stage === 'feedback' || cur.stage === 'finalFeedback') await click(wPage, '[data-action="lessonAdvance"]');
        else if (cur.stage === 'question') await answerLessonQuestion(wPage, cur.q, 'right');
        await wPage.waitForTimeout(200);
      }
      const fin = await lessonCurrent(wPage);
      assert.ok(fin && fin.stage === 'final' && fin.q && fin.q.type === 'written', 'reached the 6-mark written final check');
      await wPage.waitForSelector('.ll-answer-form [data-action="whiteboardOpen"]');
      await click(wPage, '[data-action="whiteboardOpen"]');
      await wPage.waitForSelector('.wb-overlay');
      await wPage.waitForSelector('#whiteboard-frame');
      await waitText(wPage, 'Use a pen on the Surface over Wi-Fi');
      await waitText(wPage, 'Write with a pen, mouse or trackpad on the whiteboard');
      await waitText(wPage, 'OnTask will read your handwriting on this Mac');
      assert.match(await wPage.locator('.wb-url').innerText(), /^http:\/\/\d+\.\d+\.\d+\.\d+:\d+\/whiteboard\?token=|^http:\/\/127\.0\.0\.1/, 'local Wi-Fi whiteboard URL shown');
      const frame = wPage.frameLocator('#whiteboard-frame');
      const canvas = frame.locator('#board');
      await canvas.waitFor({ state: 'visible', timeout: 10000 });
      for (const label of ['Pen', 'Eraser', 'Undo', 'Clear', 'Done']) assert.equal(await frame.locator('button', { hasText: new RegExp('^' + label + '$', 'i') }).count() >= 1, true, 'whiteboard has ' + label + ' button');
      await wPage.waitForTimeout(400);
      const box = await canvas.boundingBox();
      assert.ok(box && box.width > 200 && box.height > 200, 'whiteboard canvas is visible: ' + JSON.stringify(box));
      // Draw the real pen-stroke words "one cell thick" with mouse strokes on the whiteboard canvas.
      const lay = layout('one cell thick', { scale: 1.0, maxWidth: Math.max(300, Math.floor(box.width - 20)), marginX: 24, marginY: 60, pen: 4.5 });
      let drew = 0;
      for (const group of lay.place) {
        for (const st of group.strokes) {
          if (!st.length) continue;
          await wPage.mouse.move(box.x + st[0][0], box.y + st[0][1]);
          await wPage.mouse.down();
          for (let i = 1; i < st.length; i++) await wPage.mouse.move(box.x + st[i][0], box.y + st[i][1], { steps: 1 });
          await wPage.mouse.up();
          drew++;
        }
      }
      assert.ok(drew >= 15, 'drew pen strokes on the whiteboard: ' + drew);
      await frame.locator('#done').click();
      await waitText(wPage, 'Ink saved from the whiteboard', 10000);
      await wPage.waitForSelector('.wb-ink-img');
      assert.match(await wPage.locator('.wb-ink-img').getAttribute('src'), /^data:image\/png;base64,/, 'ink PNG preview saved');
      await wPage.waitForSelector('.wb-ocr[data-wb-ocr-status="done"]', { timeout: 30000 });
      const ocrShown = await wPage.locator('[data-wb-ocr-text]').innerText();
      assert.ok(ocrShown.length > 0, 'recognised handwriting text is shown on screen');
      assert.match(ocrShown, /one cell thick/i, 'recognition comes from the ink strokes: ' + JSON.stringify(ocrShown));
      await waitText(wPage, 'Recognised text — fix any misread words');
      await wPage.waitForSelector('#wb-typed');
      const prefilled = await wPage.locator('#wb-typed').inputValue();
      assert.equal(prefilled.trim(), ocrShown === 'No words were recognised. Write the words you wrote in the box below, or send the ink to Freebuff.' ? '' : ocrShown.trim(), 'edit box is prefilled with the recognised text');
      assert.equal(await wPage.locator('.wb-result').count(), 0, 'no mark is made before the student checks the recognised text');
      await shot(wPage, '98-whiteboard-ocr');
      // Second path: save ink PNG + question + mark scheme in one folder and open Freebuff with the prompt.
      await click(wPage, '[data-action="whiteboardFreebuff"]');
      await wPage.waitForSelector('[data-wb-freebuff-saved]', { timeout: 10000 });
      const folder = (await wPage.locator('.wb-freebuff-path').innerText()).trim();
      assert.ok(folder.startsWith(handoffDir), 'handoff folder path shown: ' + folder);
      const files = fs.readdirSync(folder).sort();
      assert.deepEqual(files, ['ink.png', 'prompt.txt', 'question.md'], 'handoff folder has ink, question and prompt');
      assert.equal(fs.readFileSync(path.join(folder, 'ink.png')).slice(0, 8).toString('hex'), '89504e470d0a1a0a', 'saved ink is a real PNG');
      const qMd = fs.readFileSync(path.join(folder, 'question.md'), 'utf8');
      assert.match(qMd, /Describe how the structure of the alveoli/);
      assert.match(qMd, /Mark scheme/);
      assert.match(qMd, /capillary network/);
      await waitText(wPage, 'Freebuff handoff folder saved');
      await wPage.waitForSelector('#wb-typed');
      // Fix misread words in the edit box and mark that text.
      await fill(wPage, '#wb-typed', 'Alveoli have a large surface area and walls one cell thick, so oxygen diffuses into the blood. Ventilation keeps a steep concentration gradient.');
      await click(wPage, '#whiteboard-dynamic button[type="submit"]');
      await wPage.waitForSelector('.wb-result', { timeout: 10000 });
      await waitText(wPage, '5 / 6 marks');
      assert.equal(await wPage.locator('.wb-points li').count(), 6, '6-mark biology shows every mark-scheme point');
      assert.equal(await wPage.locator('.wb-points li.is-missed').count(), 1);
      await waitText(wPage, 'Missing mark-scheme points');
      await waitText(wPage, 'capillary');
      await waitText(wPage, 'Teach the missing points');
      await waitText(wPage, 'after you fixed misread words');
      await wPage.waitForSelector('[data-action="whiteboardRetry"]');
      await shot(wPage, '96-whiteboard-marked');
      const wbSnap = await wPage.evaluate(async () => await window.ontask.getSnapshot());
      const rec = wbSnap.derived.whiteboardHistory[0];
      assert.ok(rec && rec.awarded === 5 && rec.total === 6 && rec.ink && rec.ink.image.startsWith('data:image/png;base64,'), 'marked whiteboard answer saved in History with ink');
      assert.equal(rec.recognition.automatic, true);
      assert.equal(rec.recognition.method, 'ocr-edited');
      assert.match(rec.recognition.engine, /tesseract\.js/);
      assert.ok(rec.recognisedText && rec.recognisedText.trim().length > 0, 'raw recognised text saved: ' + JSON.stringify(rec.recognisedText));
      assert.match(rec.answer, /Alveoli have a large surface area/);
      assert.notEqual(rec.answer.trim(), rec.recognisedText.trim(), 'edited text differs from the raw OCR text');
      await resize(wApp, 320, 700);
      await wPage.waitForTimeout(300);
      await noHorizontalOverflow(wPage, '320/whiteboard');
      await shot(wPage, '97-whiteboard-320');
      await resize(wApp, 1320, 880);
      await click(wPage, '[data-action="whiteboardRetry"]');
      await wPage.waitForTimeout(300);
      assert.equal(await wPage.locator('.wb-overlay').count(), 0, 'whiteboard closes when the question is offered again');
      await wPage.waitForSelector('#lesson-answer');
      // Finish the lesson normally so History is visible in Lessons.
      await finishLessonFlow(wPage);
      await wPage.waitForSelector('.ll-done', { timeout: 10000 });
      await click(wPage, '[data-action="lessonFinish"]');
      await wPage.waitForSelector('.lessons-page', { timeout: 10000 });
      await waitText(wPage, 'Whiteboard answers');
      await waitText(wPage, 'Gas exchange: six-mark answer practice');
      const gasRow = wPage.locator('.wb-history-card .wb-history-row', { hasText: '5 / 6' }).first();
      await gasRow.locator('summary').click();
      await wPage.waitForTimeout(150);
      const histText = await gasRow.innerText();
      assert.match(histText, /5 \/ 6/, 'History shows the marked whiteboard score');
      assert.match(histText, /capillary/i, 'History keeps the missing point');
      assert.match(histText, /Recognised handwriting/i, 'History saves the raw recognised text');
      assert.match(histText, /tesseract\.js/i, 'History shows the offline OCR engine');
      assert.deepEqual(wErrors, []);
    } finally { await wApp.close(); }
  });


  await test('whiteboard: Done works again after saving on the same page and when the whiteboard is opened again without closing the lesson modal', async () => {
    const { app: dApp, page: dPage, errors: dErrors } = await launch({ seed: true });
    try {
      await waitText(dPage, 'An Inspector Calls');
      await dPage.evaluate(() => window.ontask.startLesson({ topic: 'biology gas exchange six mark', level: 'GCSE' }));
      await dPage.waitForSelector('.lesson-lock', { timeout: 12000 });
      let guard = 0;
      while (guard++ < 30) {
        const cur = await lessonCurrent(dPage);
        if (!cur) throw new Error('lesson ended before the first question');
        if (cur.stage === 'question') break;
        if (cur.stage === 'teach' || cur.stage === 'recap' || cur.stage === 'feedback') { await click(dPage, '[data-action="lessonAdvance"]'); continue; }
        throw new Error('unexpected lesson stage before whiteboard: ' + cur.stage);
      }
      await click(dPage, '[data-action="whiteboardOpen"]');
      await dPage.waitForSelector('.wb-overlay');
      await dPage.waitForSelector('#whiteboard-frame');
      let frame = dPage.frameLocator('#whiteboard-frame');
      let canvas = frame.locator('#board');
      await canvas.waitFor({ state: 'visible', timeout: 10000 });
      await dPage.waitForTimeout(400);

      async function drawOnBoard() {
        const box = await canvas.boundingBox();
        assert.ok(box && box.width > 200 && box.height > 200, 'whiteboard canvas is visible: ' + JSON.stringify(box));
        const lay = layout('7.5', { scale: 1.0, maxWidth: Math.max(200, Math.floor(box.width - 20)), marginX: 24, marginY: 60, pen: 4.5 });
        for (const group of lay.place) {
          for (const st of group.strokes) {
            if (!st.length) continue;
            await dPage.mouse.move(box.x + st[0][0], box.y + st[0][1]);
            await dPage.mouse.down();
            for (let i = 1; i < st.length; i++) await dPage.mouse.move(box.x + st[i][0], box.y + st[i][1], { steps: 1 });
            await dPage.mouse.up();
          }
        }
      }
      async function waitDoneReady() {
        await frame.locator('#status').evaluate((el) => { el.textContent = ''; });
        await frame.locator('#done').click();
        await frame.locator('#status').filter({ hasText: 'Ink and pen strokes saved.' }).waitFor({ timeout: 10000 });
        assert.equal(await frame.locator('#done').isDisabled(), false, 'Done is enabled after saving');
        assert.equal((await frame.locator('#done').innerText()).trim(), 'Done', 'Done label returns after saving');
      }

      // First open: draw and press Done.
      await drawOnBoard();
      await waitDoneReady();
      assert.equal(await dPage.locator('.lesson-lock').count(), 1, 'lesson modal stays open under the whiteboard');

      // Same open whiteboard: draw more and press Done a second time.
      await drawOnBoard();
      await waitDoneReady();

      // Close only the whiteboard overlay, open it again on the next question and press Done.
      await click(dPage, '.wb-close-btn');
      await dPage.waitForSelector('.wb-overlay', { state: 'detached' });
      assert.equal(await dPage.locator('.lesson-lock').count(), 1, 'lesson modal is still open after closing the whiteboard');
      const cur2 = await lessonCurrent(dPage);
      assert.ok(cur2 && cur2.stage === 'question', 'back on the lesson question after closing the whiteboard');
      await answerLessonQuestion(dPage, cur2.q, 'right');
      await click(dPage, '[data-action="lessonAdvance"]');
      await dPage.waitForTimeout(300);
      const cur3 = await lessonCurrent(dPage);
      assert.ok(cur3 && cur3.stage === 'question' && cur3.stepNumber > cur2.stepNumber, 'moved to the next question without closing the lesson modal');
      await click(dPage, '[data-action="whiteboardOpen"]');
      await dPage.waitForSelector('.wb-overlay');
      await dPage.waitForSelector('#whiteboard-frame');
      frame = dPage.frameLocator('#whiteboard-frame');
      canvas = frame.locator('#board');
      await canvas.waitFor({ state: 'visible', timeout: 10000 });
      await dPage.waitForTimeout(400);
      await drawOnBoard();
      await waitDoneReady();
      assert.deepEqual(dErrors, []);
    } finally { await dApp.close(); }
  });


  await test('whiteboard: handwritten pen strokes become recognised maths text and are marked against the mark scheme', async () => {
    const { app: hApp, page: hPage, errors: hErrors } = await launch({ seed: true });
    try {
      await waitText(hPage, 'An Inspector Calls');
      // Reach the real FSMQ numeric question with answer 6 using the real lesson engine.
      await hPage.evaluate(async () => {
        await window.ontask.startLesson({ lessonId: 'fsmq-algebra-notation', level: 'GCSE' });
        for (let i = 0; i < 120; i++) {
          const snap = await window.ontask.getSnapshot();
          const payload = snap.activeLesson;
          if (!payload || !payload.view) throw new Error('lesson ended before the numeric question');
          const st = payload.view.stage;
          if (st === 'teach' || st === 'recap' || st === 'feedback' || st === 'finalFeedback') { await window.ontask.advanceLesson(); continue; }
          if (st === 'question' || st === 'final') {
            const sess = payload.session || {}, L = payload.lesson || {};
            const q = sess.retry && sess.retry.question ? sess.retry.question : (st === 'final' ? L.finalCheck : (((L.steps || [])[sess.stepIndex] || {}).question));
            const nq = window.OnTaskLesson.normalizeQuestion(q);
            if (nq.type === 'numeric' && Number(nq.answer) === 6) return;
            await window.ontask.submitLessonAnswer(window.OnTaskLesson.displayAnswer(nq));
            continue;
          }
          throw new Error('unexpected lesson stage before whiteboard maths question: ' + st);
        }
        throw new Error('did not reach the FSMQ question with answer 6');
      });
      await hPage.waitForSelector('.lesson-lock', { timeout: 12000 });
      await waitText(hPage, 'calculate g(6)');
      await click(hPage, '[data-action="whiteboardOpen"]');
      await hPage.waitForSelector('.wb-overlay');
      await hPage.waitForSelector('#whiteboard-frame');
      const frame = hPage.frameLocator('#whiteboard-frame');
      const canvas = frame.locator('#board');
      await canvas.waitFor({ state: 'visible', timeout: 10000 });
      await hPage.waitForTimeout(400);
      const box = await canvas.boundingBox();
      assert.ok(box && box.width > 200 && box.height > 200, 'whiteboard canvas is visible');
      // Draw the handwritten maths answer "6" with pointer strokes on the real whiteboard page.
      const lay = layout('6', { scale: 1.0, maxWidth: Math.max(200, Math.floor(box.width - 20)), marginX: 24, marginY: 60, pen: 4.5 });
      let drew = 0;
      for (const group of lay.place) {
        for (const st of group.strokes) {
          if (!st.length) continue;
          await hPage.mouse.move(box.x + st[0][0], box.y + st[0][1]);
          await hPage.mouse.down();
          for (let i = 1; i < st.length; i++) await hPage.mouse.move(box.x + st[i][0], box.y + st[i][1], { steps: 1 });
          await hPage.mouse.up();
          drew++;
        }
      }
      assert.ok(drew >= 1, 'drew real pen strokes for 6: ' + drew);
      await frame.locator('#done').click();
      await waitText(hPage, 'Ink saved from the whiteboard', 10000);
      await hPage.waitForSelector('.wb-ocr[data-wb-ocr-status="done"]', { timeout: 30000 });
      const recognised = (await hPage.locator('[data-wb-ocr-text]').innerText()).trim();
      assert.equal(recognised, '6', 'handwritten strokes became the text 6');
      await hPage.waitForSelector('#wb-typed');
      assert.equal((await hPage.locator('#wb-typed').inputValue()).trim(), '6', 'edit box is prefilled with the recognised maths');
      await waitText(hPage, 'Recognised maths — check or fix it');
      assert.equal(await hPage.locator('.wb-result').count(), 0, 'no mark before the learner checks the text');
      await shot(hPage, '99-whiteboard-handwritten-text');
      await click(hPage, '#whiteboard-dynamic button[type="submit"]');
      await hPage.waitForSelector('.wb-result', { timeout: 10000 });
      await waitText(hPage, '1 / 1 marks');
      assert.match(await hPage.locator('.wb-result-method').innerText(), /recognised handwriting text \(OCR, no edits\)/i, 'marked from the recognised handwriting with no edits');
      await shot(hPage, '100-whiteboard-handwritten-marked');
      const snap = await hPage.evaluate(async () => await window.ontask.getSnapshot());
      const rec = snap.derived.whiteboardHistory[0];
      assert.ok(rec && rec.awarded === 1 && rec.total === 1 && rec.answer === '6', 'marked handwritten maths saved in History');
      assert.equal(rec.recognition.method, 'ocr');
      assert.equal(rec.recognisedText, '6');
      assert.ok(rec.ink && rec.ink.strokes >= 1, 'real pen strokes count is saved with the mark');
      assert.deepEqual(hErrors, []);
    } finally { await hApp.close(); }
  });


  await test('past paper questions: every subject has a real past paper step answered on the whiteboard, marked point by point, retried and counted in progress and completion', async () => {
    const subjects = [
      { key: 'biology', subject: 'Biology', lessonId: 'biology-nervous-system-gcse', handwriting: true },
      { key: 'chemistry', subject: 'Chemistry', lessonId: 'chemistry-atomic-structure-gcse' },
      { key: 'physics', subject: 'Physics', lessonId: 'physics-waves-gcse' },
      { key: 'maths', subject: 'Maths', lessonId: 'maths-fractions-ks3' },
      { key: 'fsmq', subject: 'FSMQ', lessonId: 'fsmq-algebra-notation' },
      { key: 'geography', subject: 'Geography', lessonId: 'geography-rivers-ks3' },
      { key: 'english-language', subject: 'English Language', lessonId: 'englang-punctuation-ks3' },
      { key: 'english-literature', subject: 'English Literature', lessonId: 'englit-ozymandias-power-gcse' },
      { key: 'computer-science', subject: 'Computer Science', lessonId: 'cs-variables-data-types-ks3' },
      { key: 'spanish', subject: 'Spanish', lessonId: 'spanish-present-ar-ks3' },
      { key: 'french', subject: 'French', lessonId: 'french-avoir-etre-ks3' },
      { key: 'history', subject: 'History', lessonId: 'history-ww1-causes-gcse' },
      { key: 'religious-studies', subject: 'Religious Studies', lessonId: 'rs-christian-beliefs-gcse' },
      { key: 'business', subject: 'Business', lessonId: 'business-aims-objectives-gcse' },
      { key: 'economics', subject: 'Economics', lessonId: 'economics-scarcity-choice-gcse' },
      { key: 'psychology', subject: 'Psychology', lessonId: 'psychology-research-methods-a' },
      { key: 'sociology', subject: 'Sociology', lessonId: 'sociology-family-gcse' },
      { key: 'music', subject: 'Music', lessonId: 'music-note-values-ks3' },
      { key: 'art', subject: 'Art and Design', lessonId: 'art-colour-theory-ks3' }
    ];
    const { app: ppApp, page: ppPage, errors: ppErrors } = await launch({ seed: true });
    try {
      for (const sub of subjects) {
        // Fast-forward the lesson quiz through the real engine API so the UI test focuses on the past paper step.
        await ppPage.evaluate(async ({ lessonId }) => {
          const pre = await window.ontask.getSnapshot();
          if (pre.activeLesson) throw new Error('another lesson is still active before ' + lessonId);
          await window.ontask.startLesson({ lessonId: lessonId, level: 'GCSE' });
          for (let i = 0; i < 500; i++) {
            const snap = await window.ontask.getSnapshot();
            const p = snap.activeLesson;
            if (!p || !p.view) throw new Error('lesson ended before the past paper step: ' + lessonId);
            const st = p.view.stage;
            if (st === 'pastpaper') return;
            if (st === 'teach' || st === 'recap' || st === 'feedback' || st === 'finalFeedback') { await window.ontask.advanceLesson(); continue; }
            if (st === 'question' || st === 'final') {
              const sess = p.session || {}, L = p.lesson || {};
              const q = sess.retry && sess.retry.question ? sess.retry.question : (st === 'final' ? L.finalCheck : (((L.steps || [])[sess.stepIndex] || {}).question));
              const ans = window.OnTaskLesson.displayAnswer(window.OnTaskLesson.normalizeQuestion(q));
              await window.ontask.submitLessonAnswer(ans);
              continue;
            }
            throw new Error('unexpected stage before past paper: ' + st);
          }
          throw new Error('did not reach past paper for ' + lessonId);
        }, { lessonId: sub.lessonId });
        await ppPage.waitForSelector('.pp-card', { timeout: 15000 });
        const card = await ppPage.locator('.pp-card').innerText();
        assert.ok(card.includes('Real past paper'), sub.subject + ': past paper step must show Real past paper');
        assert.match(card, /(Edexcel|AQA|OCR)/, sub.subject + ': past paper step must name the exam board');
        assert.equal(await ppPage.locator('.pp-card [data-pp-result]').count(), 0, sub.subject + ': worked answer and mark points must stay hidden before the first attempt');
        assert.equal(await ppPage.locator('.pp-card .pp-model').count(), 0, sub.subject + ': worked answer must stay hidden before the first attempt');
        assert.ok(!/Missing mark-scheme points/.test(card), sub.subject + ': missing mark points must stay hidden before the first attempt');
        assert.ok(/past paper question/i.test(await ppPage.locator('.ll-pp-note').innerText()), sub.subject + ': lesson progress must mention the past paper steps');
        const pre = await ppPage.evaluate(async () => await window.ontask.getSnapshot());
        assert.equal(pre.activeLesson.view.pastPaper.attempted, false, sub.subject + ': not attempted yet');
        assert.equal(pre.activeLesson.view.pastPaper.result, null, sub.subject + ': no result shown before attempt');
        assert.ok(!JSON.stringify(pre.activeLesson.view.pastPaper).includes('keyPoints'), sub.subject + ': no mark points exposed before attempt');
        // Open the real whiteboard panel.
        await click(ppPage, '.pp-card [data-action="whiteboardOpen"]');
        await ppPage.waitForSelector('.wb-overlay');
        await ppPage.waitForSelector('#whiteboard-frame');
        await waitText(ppPage, 'Whiteboard answer');
        await waitText(ppPage, 'Real past paper');
        const src = await ppPage.locator('.wb-source').innerText();
        assert.match(src, /(Edexcel|AQA|OCR) [A-Za-z0-9]+, [A-Za-z]+ \d{4}, Q/, sub.subject + ': whiteboard header should show board, paper and year');
        if (sub.handwriting) {
          // Draw real pen strokes on the whiteboard for the past paper question, read them with OCR and mark them.
          const frame = ppPage.frameLocator('#whiteboard-frame');
          const canvas = frame.locator('#board');
          await canvas.waitFor({ state: 'visible', timeout: 10000 });
          await ppPage.waitForTimeout(400);
          const box = await canvas.boundingBox();
          assert.ok(box && box.width > 200 && box.height > 200, 'whiteboard canvas visible');
          const lay = layout('sight', { scale: 1.0, maxWidth: Math.max(300, Math.floor(box.width - 20)), marginX: 24, marginY: 60, pen: 4.5 });
          let drew = 0;
          for (const group of lay.place) {
            for (const st of group.strokes) {
              if (!st.length) continue;
              await ppPage.mouse.move(box.x + st[0][0], box.y + st[0][1]);
              await ppPage.mouse.down();
              for (let i = 1; i < st.length; i++) await ppPage.mouse.move(box.x + st[i][0], box.y + st[i][1], { steps: 1 });
              await ppPage.mouse.up();
              drew++;
            }
          }
          assert.ok(drew >= 5, 'drew pen strokes on the past paper whiteboard: ' + drew);
          await frame.locator('#done').click();
          await waitText(ppPage, 'Ink saved from the whiteboard', 10000);
          await ppPage.waitForSelector('#wb-typed', { timeout: 15000 });
          await fill(ppPage, '#wb-typed', 'sight');
          await click(ppPage, '#whiteboard-dynamic button[type="submit"]');
          await ppPage.waitForSelector('[data-wb-result]', { timeout: 12000 });
          const res = await ppPage.locator('[data-wb-result]').innerText();
          assert.match(res, /1 \/ 1 marks/, sub.subject + ': handwritten past paper answer marked 1/1');
          assert.match(res, /Edexcel 4BI1, Jan 2020, Q1\(b\)\(i\)/, sub.subject + ': result shows board, paper and question');
          assert.match(res, /Real past paper/, sub.subject + ': result says Real past paper');
          await click(ppPage, '.wb-panel [data-action="whiteboardClose"]');
          await ppPage.waitForSelector('.pp-result');
        } else {
          // Type instead: wrong attempt shows 0 marks and missing mark-scheme points, then retry with the worked answer.
          await click(ppPage, '[data-action="whiteboardTypeInstead"]');
          await ppPage.waitForSelector('#wb-typed');
          const isNum = await ppPage.evaluate(async () => { const s = await window.ontask.getSnapshot(); return s.activeLesson.view.pastPaper.current.questionType === 'numeric'; });
          await fill(ppPage, '#wb-typed', isNum ? '999999' : 'zzz completely wrong attempt');
          await click(ppPage, '#whiteboard-dynamic button[type="submit"]');
          await ppPage.waitForSelector('[data-wb-result]', { timeout: 12000 });
          const wrongText = await ppPage.locator('[data-wb-result]').innerText();
          assert.match(wrongText, /0 \/ \d+ marks/, sub.subject + ': wrong attempt shows 0 marks');
          assert.match(wrongText, /Missing mark-scheme points/i, sub.subject + ': wrong attempt says what is missing');
          assert.match(wrongText, /Real past paper/, sub.subject + ': result says Real past paper');
          await shot(ppPage, 'r10-past-paper-' + sub.key);
          await click(ppPage, '[data-action="whiteboardRetry"]');
          await ppPage.waitForTimeout(300);
          assert.equal(await ppPage.locator('.wb-overlay').count(), 0, sub.subject + ': whiteboard closes for a retry');
          await ppPage.waitForSelector('.pp-result');
          const model = await ppPage.evaluate(async () => { const s = await window.ontask.getSnapshot(); return s.activeLesson.view.pastPaper.result.model; });
          await click(ppPage, '.pp-card [data-action="whiteboardOpen"]');
          await ppPage.waitForSelector('.wb-overlay');
          await click(ppPage, '[data-action="whiteboardTypeInstead"]');
          await ppPage.waitForSelector('#wb-typed');
          await fill(ppPage, '#wb-typed', model);
          await click(ppPage, '#whiteboard-dynamic button[type="submit"]');
          await ppPage.waitForSelector('[data-wb-result]', { timeout: 12000 });
          const fullText = await ppPage.locator('[data-wb-result]').innerText();
          assert.match(fullText, /(\d+) \/ \1 marks/, sub.subject + ': retry with worked answer gets full marks');
          await click(ppPage, '.wb-panel [data-action="whiteboardClose"]');
          await ppPage.waitForSelector('.pp-result');
        }
        // Move through any remaining past paper questions with a real typed attempt, then finish the lesson.
        let guard = 0;
        while (guard++ < 16) {
          const snap = await ppPage.evaluate(async () => await window.ontask.getSnapshot());
          const p = snap.activeLesson;
          if (!p) break;
          if (p.view.stage === 'done') break;
          if (p.view.stage !== 'pastpaper') throw new Error(sub.subject + ': expected pastpaper stage, got ' + p.view.stage);
          if (!p.view.pastPaper.attempted) {
            await click(ppPage, '.pp-card [data-action="whiteboardOpen"][data-mode="type"]');
            await ppPage.waitForSelector('#wb-typed', { timeout: 8000 });
            await fill(ppPage, '#wb-typed', p.view.pastPaper.current.questionType === 'numeric' ? '999999' : 'zzz wrong attempt');
            await click(ppPage, '#whiteboard-dynamic button[type="submit"]');
            await ppPage.waitForSelector('[data-wb-result]', { timeout: 12000 });
            await click(ppPage, '.wb-panel [data-action="whiteboardClose"]');
            await ppPage.waitForSelector('.pp-result');
          }
          await click(ppPage, '.pp-card [data-action="lessonAdvance"]');
          await ppPage.waitForTimeout(200);
        }
        await ppPage.waitForSelector('.ll-done', { timeout: 10000 });
        const done = await ppPage.locator('.ll-done').innerText();
        assert.match(done, /Past paper questions/, sub.subject + ': done screen shows past paper results');
        assert.match(done, /Real past paper/, sub.subject + ': done screen marks the real past paper');
        await click(ppPage, '[data-action="lessonFinish"]');
        await ppPage.waitForSelector('.lessons-page', { timeout: 10000 });
      }
      await waitText(ppPage, 'Past paper questions');
      assert.ok(await ppPage.locator('.lesson-summary-pp').count() >= 1, 'finished lesson summary shows past paper results');
      assert.match(await ppPage.locator('.lesson-summary-pp').innerText(), /Real past paper/);
      assert.deepEqual(ppErrors, []);
    } finally { await ppApp.close(); }
  });

  await test('Spanish vocabulary decks: Quizlet deck card, teach step, 20-question mastery session with wrong-answer retry and saved spaced progress', async () => {
    const { app: vApp, page: vPage, errors: vErrors } = await launch({ seed: true });
    try {
      await vPage.waitForSelector('.app-shell');
      await click(vPage, '[data-action="go"][data-view="lessons"]');
      await waitText(vPage, '1386 built-in lessons work offline');
      await fill(vPage, '#lesson-topic', 'Minimum Core Vocabulary');
      await vPage.waitForSelector('.lesson-results .lesson-card', { timeout: 8000 });
      const card = vPage.locator('.lesson-results .lesson-card').filter({ hasText: /Minimum Core Vocabulary/i }).first();
      const cardText = await card.innerText();
      assert.match(cardText, /Quizlet deck · 1721 terms/, 'vocab deck card should show the Quizlet deck badge and term count');
      await card.click();
      await vPage.waitForSelector('.lesson-lock', { timeout: 10000 });
      await waitText(vPage, 'Worked example');
      assert.match(await text(vPage), /Quizlet deck/, 'deck lesson should show the Quizlet deck label');
      let snap = await vPage.evaluate(async () => await window.ontask.getSnapshot());
      assert.equal(snap.activeLesson.lesson.deckTermCount, 1721, 'deck lesson should expose all 1,721 core terms');
      assert.equal(snap.activeLesson.session.deckSelected.length, 20, 'a deck session should select 20 terms');
      assert.equal(snap.activeLesson.session.deckBaseSteps.length, 19, 'a deck session should build 19 taught questions plus the final check');
      assert.ok(snap.activeLesson.session.finalQuestion, 'a deck session should include the 20th final-check question');
      await shot(vPage, '138-spanish-vocab-teach');
      // Advance to the first question, answer wrong, and check the feedback/retry path.
      await vPage.evaluate(async () => { await window.ontask.advanceLesson(); });
      await vPage.waitForSelector('.ll-answer-form', { timeout: 8000 });
      await vPage.evaluate(async () => { await window.ontask.submitLessonAnswer('zzzz-not-the-answer'); });
      snap = await vPage.evaluate(async () => await window.ontask.getSnapshot());
      assert.ok(['feedback', 'finalFeedback', 'question', 'final'].includes(snap.activeLesson.view.stage), 'wrong answer should move to feedback or retry');
      assert.ok(snap.activeLesson.session.results.some(r => !r.firstTryCorrect), 'wrong answer should be recorded for mastery retry');
      // Finish the session through the real engine with correct answers, then finish from the done screen.
      await vPage.evaluate(async () => {
        for (let i = 0; i < 600; i++) {
          const s = await window.ontask.getSnapshot();
          const a = s.activeLesson;
          if (!a) break;
          const st = a.view.stage;
          if (st === 'done') return;
          if (st === 'teach' || st === 'recap' || st === 'feedback' || st === 'finalFeedback') { await window.ontask.advanceLesson(); continue; }
          if (st === 'question' || st === 'final') {
            const sess = a.session || {}, L = a.lesson || {};
            const q = sess.retry && sess.retry.question ? sess.retry.question : (st === 'final' ? L.finalCheck : (((L.steps || [])[sess.stepIndex] || {}).question));
            await window.ontask.submitLessonAnswer(window.OnTaskLesson.displayAnswer(window.OnTaskLesson.normalizeQuestion(q)));
            continue;
          }
          throw new Error('unexpected vocab lesson stage: ' + st);
        }
        throw new Error('vocab deck session did not reach done');
      });
      await vPage.waitForSelector('.ll-done', { timeout: 10000 });
      await waitText(vPage, 'Quizlet');
      await shot(vPage, '139-spanish-vocab-done');
      await click(vPage, '[data-action="lessonFinish"]');
      await vPage.waitForSelector('.lessons-page', { timeout: 10000 });
      const saved = await vPage.evaluate(async () => await window.ontask.getSnapshot());
      const prog = saved.data.vocabProgress['spanish-vocab-core'];
      assert.ok(prog && prog.sessions >= 1, 'deck session progress should be saved under vocabProgress');
      assert.ok(Object.keys(prog.terms).length >= 20, 'due dates should be saved for the selected terms');
      assert.ok(Object.values(prog.terms).every(t => t.dueAt > Date.now()), 'mastered/due terms should get future spaced review dates');
      assert.deepEqual(vErrors, []);
    } finally { await vApp.close(); }
  });

  /* ---------- 8. Round 22: AI marking settings and honest fallback labels ---------- */
  await test('AI settings: choice and setup are obvious, connection errors are plain, saving keeps the key hidden', async () => {
    const { app: aApp, page: aPage, errors: aErrors } = await launch({ seed: true });
    try {
      await waitText(aPage, 'An Inspector Calls');
      await click(aPage, '[data-action="go"][data-view="settings"]');
      await aPage.waitForSelector('[data-ai-card]', { timeout: 10000 });
      await waitText(aPage, 'AI marking and handwriting');
      await waitText(aPage, 'Mark answers with a real AI model');
      assert.match(await aPage.locator('[data-ai-badge]').innerText(), /Not set up|offline fallback/i, 'AI is off by default');
      await shot(aPage, '140-ai-settings-off');
      await aPage.selectOption('#ai-provider', 'compatible');
      await fill(aPage, '#ai-base', 'http://127.0.0.1:1/v1');
      await fill(aPage, '#ai-model', 'test-model');
      await click(aPage, '[data-action="testAi"]');
      await waitText(aPage, 'Could not connect', 8000);
      await fill(aPage, '#ai-key', 'sk-ui-secret-key-do-not-echo');
      await click(aPage, 'form[data-form="aiSettings"] button[type="submit"]');
      await waitText(aPage, 'AI on', 8000);
      await aPage.waitForSelector('[data-ai-badge]');
      assert.match(await aPage.locator('[data-ai-badge]').innerText(), /AI on/i, 'badge shows AI is on after save');
      assert.equal(await aPage.locator('#ai-key').inputValue(), '', 'saved key is not put back into the input');
      assert.equal((await text(aPage)).includes('sk-ui-secret-key-do-not-echo'), false, 'saved API key is never echoed in the page');
      await waitText(aPage, 'AI settings saved.', 8000);
      await shot(aPage, '141-ai-settings-on');
      assert.deepEqual(aErrors, []);
    } finally { await aApp.close(); }
  });

  await test('AI fallback: with no model set up the lesson feedback says clearly that offline fallback was used', async () => {
    const { app: fApp, page: fPage, errors: fErrors } = await launch({ seed: true });
    try {
      await waitText(fPage, 'An Inspector Calls');
      await fPage.evaluate(() => window.ontask.startLesson({ topic: 'moles', level: 'GCSE' }));
      await fPage.waitForSelector('.lesson-lock', { timeout: 12000 });
      let cur = await lessonCurrent(fPage);
      let guard = 0;
      while (cur && guard++ < 12) {
        if (cur.stage === 'teach') { await click(fPage, '[data-action="lessonAdvance"]'); cur = await lessonCurrent(fPage); continue; }
        if (cur.stage === 'question') break;
        if (cur.stage === 'recap') { await click(fPage, '[data-action="lessonAdvance"]'); cur = await lessonCurrent(fPage); continue; }
        break;
      }
      assert.ok(cur && cur.stage === 'question' && cur.q, 'reached a lesson question');
      await answerLessonQuestion(fPage, cur.q, 'wrong');
      await fPage.waitForSelector('.ll-feedback [data-marker="fallback"]', { timeout: 8000 });
      const fbText = await fPage.locator('.ll-feedback').innerText();
      assert.match(fbText, /Offline fallback used/i, 'feedback says offline fallback was used');
      assert.match(fbText, /Set up AI marking in Settings/i, 'feedback points to the setup step');
      assert.ok(!/Marked by AI/i.test(fbText), 'fallback is never labelled as AI marking');
      await shot(fPage, '142-ai-offline-fallback-label');
      assert.deepEqual(fErrors, []);
    } finally { await fApp.close(); }
  });

  await test('formula equivalence UI: typing P = I^2 X R on the electrical power lesson is marked right with the mark scheme shown', async () => {
    const { app: eqApp, page: eqPage, errors: eqErrors } = await launch({ seed: true });
    try {
      await waitText(eqPage, 'An Inspector Calls');
      await eqPage.evaluate(() => window.ontask.startLesson({ lessonId: 'physics-course-elec-power-i2r', level: 'GCSE', restart: true }));
      await eqPage.waitForSelector('.lesson-lock', { timeout: 12000 });
      let cur = await lessonCurrent(eqPage);
      let guard = 0;
      while (cur && guard++ < 14) {
        if (cur.stage === 'teach' || cur.stage === 'recap') { await click(eqPage, '[data-action="lessonAdvance"]'); cur = await lessonCurrent(eqPage); continue; }
        if (cur.stage === 'question') break;
        break;
      }
      assert.ok(cur && cur.stage === 'question', 'reached the power equation question');
      await waitText(eqPage, 'Write the power equation using current and resistance', 8000);
      await fill(eqPage, '#lesson-answer', 'P = I^2 X R');
      await eqPage.locator('form[data-form="lessonAnswer"] button[type="submit"]').click();
      await eqPage.waitForSelector('.ll-feedback.is-correct', { timeout: 8000 });
      const fbText = await eqPage.locator('.ll-feedback.is-correct').innerText();
      assert.match(fbText, /Right first time|That is it/i, 'typed equivalent formula is marked right');
      assert.match(fbText, /Why this is right/i, 'feedback explains why it is right');
      assert.match(fbText, /Power = current squared x resistance/i, 'mark-scheme formula is shown');
      assert.match(fbText, /P = I\^2 R|current squared x resistance/i, 'mark-scheme working and key idea are shown');
      assert.ok(!/Not quite|not algebraically/i.test(fbText), 'equivalent form is not rejected');
      await shot(eqPage, '143-formula-equivalent-power-marked-right');
      assert.deepEqual(eqErrors, []);
    } finally { await eqApp.close(); }
  });

  await test('local reader settings: switch, model size, free memory, plain small-model note and clear unavailable state', async () => {
    const { app: lrApp, page: lrPage, errors: lrErrors } = await launch({ seed: true });
    try {
      await waitText(lrPage, 'An Inspector Calls');
      await click(lrPage, '[data-action="go"][data-view="settings"]');
      await lrPage.waitForSelector('[data-local-reader-card]', { timeout: 10000 });
      await waitText(lrPage, 'Local AI reading');
      assert.match(await lrPage.locator('[data-local-reader-badge]').innerText(), /Off · existing reader/i, 'local reader is off by default');
      const settingsText = await lrPage.locator('[data-local-reader-card]').innerText();
      assert.match(settingsText, /Free memory now:\s*\d+\s*MB/i, 'free memory is shown');
      assert.match(settingsText, /small model makes more mistakes than a big one/i, 'plain note about small models is shown');
      assert.match(settingsText, /never allows 7B or larger/i, 'size limit is stated plainly');
      assert.match(settingsText, /never pulls a big model automatically/i, 'no automatic big-model download is stated');
      const modelOptions = await lrPage.locator('#local-read-model option').allTextContents();
      assert.equal(modelOptions.length, 3, 'exactly three safe model choices');
      assert.match(modelOptions[0], /Qwen3\.5 2B Q4/i);
      assert.match(modelOptions[1], /Qwen3\.5 4B/i);
      assert.match(modelOptions[2], /Llama 3\.2 3B/i);
      assert.equal(modelOptions.some(function (t) { return /\b(?:7|8|13|70)B\b/i.test(t); }), false, 'no 7B or bigger option');
      assert.equal(await lrPage.locator('#local-read-enabled').isChecked(), false, 'switch is visibly present and off');
      await lrPage.locator('#local-read-enabled').check();
      await lrPage.selectOption('#local-read-model', 'qwen3.5-2b-q4');
      await click(lrPage, 'form[data-form="localReaderSettings"] button[type="submit"]');
      await waitText(lrPage, 'Local reader settings saved.', 10000);
      const snap = await lrPage.evaluate(async () => await window.ontask.getSnapshot());
      assert.equal(snap.data.settings.ai.localRead, true, 'settings switch saved');
      assert.equal(snap.data.settings.ai.localModel, 'qwen3.5-2b-q4', 'default model saved');
      assert.match(await lrPage.locator('[data-local-reader-badge]').innerText(), /Local AI on/i, 'badge shows local AI is on');
      const statusText = await lrPage.locator('[data-local-reader-status]').innerText();
      assert.match(statusText, /existing offline reader|not available/i, 'unavailable model server is said plainly, not hidden');
      await shot(lrPage, '144-local-reader-settings');
      assert.deepEqual(lrErrors, []);
    } finally { await lrApp.close(); }
  });

  await test('Round 28 UI: lesson top and primary action visible, Ask below card, whiteboard help collapsed, nav readable, one primary on Today', async () => {
    const { app: rApp, page: rPage, errors: rErrors } = await launch({ seed: true });
    try {
      await waitText(rPage, 'An Inspector Calls');
      await resize(rApp, 360, 800);
      // Bottom nav labels are readable at 360px.
      const navFont = await rPage.evaluate(() => {
        const el = document.querySelector('.mobile-nav-item');
        return el ? parseFloat(getComputedStyle(el).fontSize) : 0;
      });
      assert.ok(navFont >= 10, 'bottom nav labels should be at least 10px at 360, got ' + navFont);
      // Today has one primary action: Add task is secondary while the hero has Begin focus.
      const addCls = await rPage.locator('.today-page [data-action="addTask"]').first().getAttribute('class');
      assert.ok(addCls && addCls.includes('btn-secondary') && !addCls.includes('btn-primary'), 'Today Add task is secondary, got ' + addCls);
      assert.equal(await rPage.locator('.today-page .btn-primary').count(), 0, 'no filled btn-primary competes with the hero action');
      assert.ok(await rPage.locator('.today-page .hero .btn-light').count() >= 1, 'hero keeps the single clear primary action');
      // Lesson library chips are compact on a phone: non-essential chips hidden.
      await click(rPage, '[data-action="go"][data-view="lessons"]');
      await waitText(rPage, 'Lesson library');
      const hiddenTrial = await rPage.evaluate(() => {
        const el = document.querySelector('.lesson-card-meta.is-trial');
        return el ? getComputedStyle(el).display : 'none';
      });
      assert.equal(hiddenTrial, 'none', 'non-essential trial chip is hidden at 360');
      // Open a lesson at 1440 and jump to its first question.
      await resize(rApp, 1440, 900);
      await rPage.evaluate(() => window.ontask.startLesson({ lessonId: 'physics-course-elec-power-i2r', level: 'GCSE', restart: true }));
      await rPage.waitForSelector('.lesson-lock', { timeout: 12000 });
      await rPage.waitForTimeout(250);
      const titleBox = await rPage.locator('.ll-title').boundingBox();
      assert.ok(titleBox && titleBox.y >= 0 && titleBox.y < 200, 'lesson title stays at the top of the screen, y=' + (titleBox && titleBox.y));
      assert.match(await rPage.locator('[data-ll-mastery]').innerText(), /Mastery:\s*0\s*\/\s*20/i, 'live mastery progress is visible');
      await click(rPage, '[data-action="lessonAdvance"]');
      await rPage.waitForSelector('.ll-question', { timeout: 8000 });
      await rPage.waitForTimeout(250);
      const scrollTop = await rPage.evaluate(() => (document.querySelector('.lesson-lock') || {}).scrollTop || 0);
      assert.ok(scrollTop < 40, 'question does not auto-scroll the header away, scrollTop=' + scrollTop);
      const order = await rPage.evaluate(() => {
        const main = document.querySelector('.ll-main'), ask = document.querySelector('.ll-ask');
        return !!(main && ask && (main.compareDocumentPosition(ask) & Node.DOCUMENT_POSITION_FOLLOWING));
      });
      assert.equal(order, true, 'Ask panel is below the lesson card in the DOM');
      const btnBox = await rPage.locator('form[data-form="lessonAnswer"] button[type="submit"]').boundingBox();
      assert.ok(btnBox && btnBox.y + btnBox.height <= 900, 'Check answer is visible without scrolling at 1440, bottom=' + (btnBox && (btnBox.y + btnBox.height)));
      // Whiteboard at 360: Wi-Fi setup is collapsed, so the canvas is reachable.
      await resize(rApp, 360, 800);
      await click(rPage, '[data-action="whiteboardOpen"]');
      await rPage.waitForSelector('.wb-overlay', { timeout: 8000 });
      const wb = await rPage.evaluate(() => {
        const d = document.querySelector('details.wb-wifi');
        const f = document.getElementById('whiteboard-frame');
        return { open: !!(d && d.hasAttribute('open')), helpH: d ? d.getBoundingClientRect().height : 999, frameTop: f ? f.getBoundingClientRect().top : 999 };
      });
      assert.equal(wb.open, false, 'Wi-Fi help is collapsed by default on the whiteboard');
      assert.ok(wb.helpH < 90, 'collapsed Wi-Fi help is compact, height=' + wb.helpH);
      assert.ok(wb.frameTop < 520, 'whiteboard canvas starts high on the phone screen, top=' + wb.frameTop);
      await click(rPage, '.wb-panel [data-action="whiteboardClose"]');
      await shot(rPage, '145-round28-lesson-question-360');
      assert.deepEqual(rErrors, []);
    } finally { await rApp.close(); }
  });

  await test('Round 30 UI: local AI fallback says built-in rules, marking language selector works in Arabic RTL, and feedback wraps at 320 px', async () => {
    const { app: mApp, page: mPage, errors: mErrors } = await launch({ seed: true });
    try {
      const I18n = require(path.join(ROOT, 'src', 'core', 'i18n'));
      await waitText(mPage, 'An Inspector Calls');
      await click(mPage, '[data-action="go"][data-view="settings"]');
      await mPage.waitForSelector('[data-local-reader-card]', { timeout: 10000 });
      const langOpts = await mPage.locator('#marking-language option').allTextContents();
      assert.equal(langOpts.length, 7, 'seven marking language options');
      assert.ok(langOpts.some(function (t) { return /draft/i.test(t); }), 'draft packs are marked as drafts');
      await mPage.selectOption('#marking-language', 'ar');
      await mPage.waitForFunction(() => document.documentElement.dir === 'rtl', null, { timeout: 5000 });
      await mPage.waitForSelector('#local-read-enabled', { timeout: 5000 });
      await mPage.locator('#local-read-enabled').check();
      await click(mPage, 'form[data-form="localReaderSettings"] button[type="submit"]');
      await waitText(mPage, 'Local reader settings saved.', 10000);
      const snap = await mPage.evaluate(async () => await window.ontask.getSnapshot());
      assert.equal(snap.data.settings.ai.localRead, true, 'local AI switch is on');
      await mPage.evaluate(() => window.ontask.startLesson({ topic: 'moles', level: 'GCSE' }));
      await mPage.waitForSelector('.lesson-lock', { timeout: 12000 });
      let cur = await lessonCurrent(mPage);
      let guard = 0;
      while (cur && guard++ < 12) {
        if (cur.stage === 'teach' || cur.stage === 'recap') { await click(mPage, '[data-action="lessonAdvance"]'); cur = await lessonCurrent(mPage); continue; }
        if (cur.stage === 'question') break;
        break;
      }
      assert.ok(cur && cur.stage === 'question' && cur.q, 'reached a lesson question');
      await answerLessonQuestion(mPage, cur.q, 'wrong');
      await mPage.waitForSelector('.ll-feedback [data-marker="fallback"]', { timeout: 8000 });
      await waitText(mPage, I18n.t('marker.markedByRules', 'ar'), 5000);
      const fbText = await mPage.locator('.ll-feedback').innerText();
      assert.match(fbText, new RegExp(I18n.t('marker.markedByRules', 'ar').slice(0, 16)), 'fallback label is translated in Arabic');
      assert.ok(!/Marked by AI/i.test(fbText), 'fallback is never labelled as AI marking');
      await resize(mApp, 320, 760);
      await mPage.waitForTimeout(200);
      const overflow = await mPage.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      assert.ok(overflow <= 2, 'marking feedback has no horizontal overflow at 320 px in Arabic, got ' + overflow + ' px');
      await shot(mPage, '146-round30-local-fallback-arabic-320');
      assert.deepEqual(mErrors, []);
    } finally { await mApp.close(); }
  });

  await test('Round 36 UI: Groq Settings has a masked key field, Use switch, Save and Check key with honest errors and no key echo', async () => {
    const { app: gApp, page: gPage, errors: gErrors } = await launch({ seed: true });
    try {
      await waitText(gPage, 'An Inspector Calls');
      await click(gPage, '[data-action="go"][data-view="settings"]');
      await gPage.waitForSelector('[data-groq-card]', { timeout: 10000 });
      await waitText(gPage, 'Groq cloud AI marking');
      assert.match(await gPage.locator('[data-groq-badge]').innerText(), /Groq AI off/i, 'Groq is off by default');
      assert.equal(await gPage.locator('#groq-api-key').getAttribute('type'), 'password', 'Groq key field is masked');
      assert.equal(await gPage.locator('#groq-enabled').isChecked(), false, 'Use Groq AI marking switch is off by default');
      assert.match(await gPage.locator('label[for="groq-enabled"]').innerText(), /Use Groq AI marking/i);
      // Check key with no saved key gives a clear plain error.
      await click(gPage, '[data-action="testGroqKey"]');
      await waitText(gPage, 'No Groq API key is saved', 8000);
      const noKeyResult = await gPage.locator('[data-groq-test-result]').innerText();
      assert.match(noKeyResult, /Groq key check failed/i, 'Check key reports the exact error');
      // Save a fake key and turn Groq on: key stays hidden and snapshot has no key.
      const fakeKey = 'gsk_ui_fake_key_do_not_echo_123456';
      await fill(gPage, '#groq-api-key', fakeKey);
      await gPage.locator('#groq-enabled').check();
      await click(gPage, 'form[data-form="groqSettings"] button[type="submit"]');
      await waitText(gPage, 'Groq settings saved.', 10000);
      const snap = await gPage.evaluate(async () => await window.ontask.getSnapshot());
      assert.equal(snap.data.settings.ai.groqAi, true, 'Groq switch saved');
      assert.equal(snap.data.settings.ai.groqApiKey, undefined, 'Groq key is not sent to the window');
      assert.match(await gPage.locator('[data-groq-badge]').innerText(), /Groq AI on/i, 'badge shows Groq is on');
      assert.equal(await gPage.locator('#groq-api-key').inputValue(), '', 'saved Groq key is not put back into the field');
      assert.equal((await text(gPage)).includes(fakeKey), false, 'saved Groq key is never echoed in the page');
      // Check key again: it calls Groq GET /models with the saved key and reports ok or the exact error.
      await click(gPage, '[data-action="testGroqKey"]');
      await gPage.waitForFunction(() => {
        const el = document.querySelector('[data-groq-test-result]');
        return !!(el && /Groq key works|Groq key check failed/i.test(el.textContent || ''));
      }, null, { timeout: 20000 });
      const resultText = await gPage.locator('[data-groq-test-result]').innerText();
      assert.match(resultText, /Groq key works|Groq key check failed/i, 'Check key reports ok or the exact error');
      assert.equal((await text(gPage)).includes(fakeKey), false, 'Groq key is never shown in the check result or toast');
      assert.deepEqual(gErrors, []);
    } finally { await gApp.close(); }
  });

  await test('Round 31 UI: Local AI reading badge and Settings card fit at 320 px in all 7 languages', async () => {
    const { app: bApp, page: bPage, errors: bErrors } = await launch({ seed: true });
    try {
      await waitText(bPage, 'An Inspector Calls');
      await click(bPage, '[data-action="go"][data-view="settings"]');
      await bPage.waitForSelector('[data-local-reader-card]', { timeout: 10000 });
      // Turn local AI on so the badge shows a live state, not the default Off label.
      await bPage.locator('#local-read-enabled').check();
      await click(bPage, 'form[data-form="localReaderSettings"] button[type="submit"]');
      await waitText(bPage, 'Local reader settings saved.', 10000);
      await resize(bApp, 320, 760);
      for (const code of ['en', 'es', 'fr', 'de', 'ar', 'zh', 'hi']) {
        await bPage.selectOption('#marking-language', code);
        await bPage.waitForFunction((c) => document.documentElement.lang === c, code, { timeout: 5000 });
        await bPage.waitForSelector('#local-reader-settings', { timeout: 5000 });
        await bPage.waitForTimeout(180);
        const info = await bPage.evaluate(() => {
          const card = document.querySelector('#local-reader-settings');
          const badge = document.querySelector('[data-local-reader-badge]');
          const cr = card.getBoundingClientRect(), br = badge.getBoundingClientRect();
          return {
            dir: document.documentElement.dir, sw: document.documentElement.scrollWidth, iw: window.innerWidth,
            cardSw: card.scrollWidth, cardCw: card.clientWidth,
            left: cr.left, right: cr.right, bLeft: br.left, bRight: br.right,
            bSw: badge.scrollWidth, bCw: badge.clientWidth, badgeText: badge.innerText.trim()
          };
        });
        assert.equal(info.dir, code === 'ar' ? 'rtl' : 'ltr', code + ': text direction');
        assert.ok(info.badgeText.length > 0, code + ': badge has text');
        assert.ok(info.sw <= info.iw + 1, code + ': page scrollWidth ' + info.sw + ' > viewport ' + info.iw);
        assert.ok(info.cardSw <= info.cardCw + 1, code + ': card scrollWidth ' + info.cardSw + ' > client ' + info.cardCw);
        assert.ok(info.left >= -1 && info.right <= info.iw + 1, code + ': card inside viewport ' + info.left + '..' + info.right);
        assert.ok(info.bLeft >= -1 && info.bRight <= info.iw + 1, code + ': badge inside viewport ' + info.bLeft + '..' + info.bRight);
        assert.ok(info.bSw <= info.bCw + 1, code + ': badge text clipped ' + info.bSw + ' > ' + info.bCw);
      }
      await shot(bPage, '147-round31-settings-badge-hi-320');
      assert.deepEqual(bErrors, []);
    } finally { await bApp.close(); }
  });

  const failed = results.filter(r => !r.ok);
  fs.writeFileSync(path.join(ROOT, 'out', 'ui-test-results.json'), JSON.stringify({ when: new Date().toISOString(), total: results.length, passed: results.length - failed.length, failed: failed.length, results }, null, 2));
  console.log('\n' + (results.length - failed.length) + ' passed, ' + failed.length + ' failed, ' + results.length + ' total');
  if (failed.length) { failed.forEach(f => console.log('  FAILED: ' + f.name + ' — ' + f.error)); process.exit(1); }
}

main().catch((e) => { console.error('UI TEST RUNNER ERROR', e); process.exit(1); });
