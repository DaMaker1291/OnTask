'use strict';
const path = require('path'); const fs = require('fs'); const os = require('os');
const { _electron: electron } = require('playwright-core');
(async () => {
  const exe = path.resolve('out/linux/OnTask-linux-x64/OnTask');
  if (!fs.existsSync(exe)) throw new Error('packaged Linux app not found at ' + exe);
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-packaged-'));
  const app = await electron.launch({ executablePath: exe, args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--user-data-dir=' + path.join(dataDir, 'p')], env: { ...process.env, ELECTRON_DISABLE_SANDBOX: '1', ONTASK_TEST_MODE: '1', ONTASK_DATA_DIR: dataDir, ONTASK_SEED: 'demo' }, timeout: 30000 });
  const page = await app.firstWindow();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.waitForSelector('.app-shell', { timeout: 15000 });
  await page.waitForTimeout(700);
  const title = await page.title();
  const text = (await page.evaluate(() => document.body.innerText)).slice(0, 120).replace(/\n+/g, ' | ');
  console.log('PACKAGED_OK title=' + title + ' text=' + text);
  // Round 5: open Lessons and launch a real lesson, then confirm the lesson lock renders.
  await page.locator('[data-action="go"][data-view="lessons"]').first().click();
  await page.waitForFunction(() => document.body.innerText.includes('Lesson library'), null, { timeout: 10000 });
  const libraryCount = await page.locator('.lesson-card').count();
  // Round 6: the browser offers a generated lesson for a topic outside the bank.
  await page.locator('#lesson-topic').fill('Cuban Missile Crisis');
  await page.waitForSelector('.lesson-gen-card', { timeout: 8000 });
  const genText = (await page.locator('.lesson-gen-card').innerText()).replace(/\s+/g, ' ').slice(0, 180);
  console.log('PACKAGED_GENERATOR_CARD ' + genText);
  if (libraryCount < 150) { console.error('PACKAGED_FAIL library too small: ' + libraryCount); process.exit(1); }
  // Round 7: Olympiad hub, an IMO lesson, and the offline Ask box inside the packaged app.
  await page.locator('[data-action="go"][data-view="olympiad"]').filter({ visible: true }).first().click();
  await page.waitForFunction(() => document.body.innerText.toLowerCase().includes('olympiad hub'), null, { timeout: 10000 });
  const trackCount = await page.locator('.oly-track-card').count();
  const topicCount = await page.locator('.oly-topic').count();
  const hardCount = await page.locator('.oly-hard').count();
  const mockCount = await page.locator('.oly-mock-card').count();
  const studyCount = await page.locator('.oly-study-card').count();
  await page.locator('.oly-topic[data-lesson-id="imo-nt-modular"]').click();
  await page.waitForSelector('.lesson-lock', { timeout: 12000 });
  await page.waitForFunction(() => { const t = document.body.innerText.toLowerCase(); return t.includes('ask about this lesson') && t.includes('imo · mathematics · olympiad'); }, null, { timeout: 10000 });
  await page.locator('#lesson-ask').fill('What is modular arithmetic?');
  await page.locator('form[data-form="lessonAsk"] button[type="submit"]').click();
  await page.waitForSelector('#ll-ask-result .ll-ask-card.is-answer', { timeout: 8000 });
  const askInfo = await page.evaluate(() => ({ answer: (document.querySelector('#ll-ask-result .ll-ask-answer') || {}).textContent.slice(0, 140), example: !!document.querySelector('#ll-ask-result .ll-ask-example'), source: (document.querySelector('#ll-ask-result .ll-ask-source') || {}).textContent }));
  console.log('PACKAGED_OLYMPIAD tracks=' + trackCount + ' topics=' + topicCount + ' hard=' + hardCount + ' mocks=' + mockCount + ' study=' + studyCount + ' ask=' + JSON.stringify(askInfo));
  if (trackCount !== 3 || topicCount !== 36 || hardCount !== 6 || mockCount !== 4 || studyCount !== 1 || !askInfo.example || !/modular|remainder/i.test(askInfo.answer || '')) { console.error('PACKAGED_FAIL olympiad or Ask did not render'); process.exit(1); }
  const unlocked = await page.evaluate(() => window.ontask.verifyUnlockCode('ON-TASK-2026'));
  if (!unlocked || !unlocked.ok) { console.error('PACKAGED_FAIL could not end the IMO lesson early with the test code'); process.exit(1); }
  await page.waitForFunction(() => !document.querySelector('.lesson-lock'), null, { timeout: 10000 });
  await page.waitForTimeout(400);
  // Round 8: start a timed mock paper, check the timer and Ask Freebuff handoff, then end it with the test code.
  await page.locator('[data-action="go"][data-view="olympiad"]').filter({ visible: true }).first().click();
  await page.waitForFunction(() => document.body.innerText.includes('Timed IMO mock papers'), null, { timeout: 10000 });
  await page.locator('.oly-mock-start[data-paper-id="imo-mock-1"]').click();
  await page.waitForSelector('.mock-lock', { timeout: 12000 });
  await page.waitForFunction(() => /^\d{2}:\d{2}$/.test(((document.querySelector('.mock-timer') || {}).textContent || '').trim()), null, { timeout: 10000 });
  const mockTimer = (await page.locator('.mock-timer').innerText()).trim();
  await page.locator('.mock-freebuff-btn').click();
  await page.waitForTimeout(500);
  const mockClip = await page.evaluate(() => window.ontask.test.readClipboard());
  const mockInfo = { timer: mockTimer, clipboard: (mockClip.text || '').slice(0, 120), lock: await page.locator('.mock-lock').count() };
  console.log('PACKAGED_MOCK ' + JSON.stringify(mockInfo));
  if (!/^\d{2}:\d{2}$/.test(mockTimer) || !/Number theory and algebra/.test(mockClip.text || '') || !/Question 1 of 5/.test(mockClip.text || '') || mockInfo.lock !== 1) { console.error('PACKAGED_FAIL mock paper or Freebuff handoff did not render'); process.exit(1); }
  const mockUnlocked = await page.evaluate(() => window.ontask.verifyUnlockCode('ON-TASK-2026'));
  if (!mockUnlocked || !mockUnlocked.ok) { console.error('PACKAGED_FAIL could not end the mock paper early with the test code'); process.exit(1); }
  await page.waitForFunction(() => !document.querySelector('.mock-lock'), null, { timeout: 10000 });
  await page.waitForTimeout(400);
  await page.locator('[data-action="go"][data-view="lessons"]').filter({ visible: true }).first().click();
  await page.waitForFunction(() => document.body.innerText.includes('Lesson library'), null, { timeout: 10000 });
  await page.locator('#lesson-topic').fill('GCSE chemistry moles');
  await page.locator('form[data-form="startLesson"] button[type="submit"]').click();
  await page.waitForSelector('.lesson-lock', { timeout: 12000 });
  await page.waitForFunction(() => document.querySelector('.ll-title') && document.body.innerText.includes('Step 1 of'), null, { timeout: 10000 });
  const lessonInfo = await page.evaluate(() => ({ title: (document.querySelector('.ll-title') || {}).textContent, step: (document.querySelector('.ll-step-count strong') || {}).textContent, teach: !!document.querySelector('.ll-teach'), example: !!document.querySelector('.ll-example'), freebuff: !!document.querySelector('[data-bundle-id="com.freebuff.app"]') }));
  await page.locator('[data-action="lessonAdvance"]').click();
  await page.waitForSelector('.ll-answer-form', { timeout: 8000 });
  const questionInfo = await page.evaluate(() => ({ form: !!document.querySelector('form[data-form="lessonAnswer"]'), prompt: (document.querySelector('.ll-question-prompt') || {}).textContent.slice(0, 60) }));
  console.log('PACKAGED_LESSON library=' + libraryCount + ' ' + JSON.stringify(lessonInfo) + ' question=' + JSON.stringify(questionInfo));
  console.log('errors=' + JSON.stringify(errors));
  if (!lessonInfo.teach || !lessonInfo.example || !questionInfo.form) { console.error('PACKAGED_FAIL lesson screen did not render'); process.exit(1); }
  if (errors.length) { console.error('PACKAGED_FAIL renderer errors'); process.exit(1); }
  await app.close();
})().catch(e => { console.error('PACKAGED_FAIL', e); process.exit(1); });
