'use strict';
/*
 * Round 8 student persona playtest. Acts as Shaurjesh, Year 11, in the real
 * Electron UI: opens the Olympiad hub, checks the Study today card, then sits
 * one full timed mock paper per track (IMO, IChO, BIO) inside Lesson Lock.
 * Each paper: timer ticks, one answer is deliberately wrong to create a weak
 * topic, written answers use the model proof, the score report shows score,
 * time taken, weak topics and a redo button, and every attempt is saved.
 * Also checks the Ask Freebuff handoff from a mock paper.
 * Writes out/persona-r8-results.json and out/persona-r8.log.
 * Run: ONTASK_DISPLAY_NUM=92 .tools/run-with-display.sh node scripts/persona-playtest-r8.js
 */
const path = require('path');
const fs = require('fs');
const os = require('os');
const assert = require('assert');
const { _electron: electron } = require('playwright-core');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'out');
const TRACKS = [{ id: 'imo', code: 'IMO' }, { id: 'icho', code: 'IChO' }, { id: 'bio', code: 'BIO' }];
const logLines = [];
function log(msg) { const line = '[' + new Date().toISOString().slice(11, 19) + '] ' + msg; logLines.push(line); console.log(line); }
function tmpDir() { return fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-persona-r8-')); }

async function launch() {
  const dataDir = tmpDir();
  const app = await electron.launch({
    executablePath: path.join(ROOT, 'node_modules', 'electron', 'dist', 'electron'),
    args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--user-data-dir=' + path.join(dataDir, 'profile'), ROOT],
    env: { ...process.env, ELECTRON_DISABLE_SANDBOX: '1', ONTASK_TEST_MODE: '1', ONTASK_DATA_DIR: dataDir, ONTASK_SEED: 'demo' },
    timeout: 30000
  });
  const page = await app.firstWindow();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  await page.waitForSelector('.app-shell', { timeout: 15000 });
  await page.waitForTimeout(500);
  return { app, page, dataDir, errors };
}
async function click(page, sel) {
  const loc = page.locator(sel).filter({ visible: true }).first();
  await loc.waitFor({ state: 'visible', timeout: 8000 });
  await loc.click();
  await page.waitForTimeout(250);
}
async function waitText(page, needle, timeout) {
  await page.waitForFunction((s) => document.body.innerText.toLowerCase().includes(String(s).toLowerCase()), needle, { timeout: timeout || 8000 });
}
async function shot(page, name) {
  fs.mkdirSync(OUT, { recursive: true });
  await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(OUT, name + '.png') });
}
async function readMockQ(page) {
  return await page.evaluate(async () => {
    const snap = await window.ontask.getSnapshot();
    const p = snap.activeLesson;
    if (!p || !p.view || p.view.kind !== 'mock') return null;
    const paper = window.OnTaskMockPapers.getPaper(p.view.paperId);
    const q = paper.questions[p.view.currentIndex];
    return { id: q.id, kind: q.kind, marks: q.marks, topicTitle: q.topicTitle, expected: window.OnTaskMockPapers.expectedAnswer(q), model: q.model || '', prompt: p.view.current.prompt };
  });
}
async function submitMock(page, answer) {
  const loc = page.locator('#mock-answer').filter({ visible: true }).first();
  await loc.waitFor({ state: 'visible', timeout: 8000 });
  await loc.fill(String(answer));
  await page.locator('form[data-form="mockAnswer"] button[type="submit"]').click();
  await page.waitForSelector('.mock-feedback', { timeout: 8000 });
  await page.waitForTimeout(180);
}

async function main() {
  const results = { startedAt: new Date().toISOString(), tracks: [], pass: false, errors: [] };
  const { app, page, errors } = await launch();
  try {
    await click(page, '[data-action="go"][data-view="olympiad"]');
    await waitText(page, 'Olympiad hub');
    await waitText(page, 'Study today');
    const hubText = await page.evaluate(() => document.body.innerText);
    assert.match(hubText, /nearest mock paper/i, 'Study today card needs the nearest mock paper');
    assert.match(hubText, /IMO Mock Paper 1/, 'Study today card should name the nearest IMO paper');
    assert.match(hubText, /Jan 2027/, 'Study today card should show the nearest paper date');
    const studyLesson = await page.locator('.oly-study-start').getAttribute('data-lesson-id');
    assert.ok(studyLesson && studyLesson.startsWith('imo-'), 'Study today card should offer the next IMO lesson');
    log('Study today card: next lesson ' + studyLesson + ', nearest paper IMO Mock Paper 1 (Jan 2027)');
    await shot(page, 'persona-r8-hub-study-today');

    for (const track of TRACKS) {
      await click(page, '.oly-track-card[data-track="' + track.id + '"]');
      await waitText(page, track.code + ' mock papers');
      const paper = await page.evaluate((tid) => {
        const p = window.OnTaskMockPapers.papersFor(tid)[0];
        return { id: p.id, title: p.title, paperCode: p.paperCode, marks: window.OnTaskMockPapers.totalMarks(p), questions: p.questions.length, durationMin: p.durationMin };
      }, track.id);
      log(track.code + ': sitting ' + paper.paperCode + ' — ' + paper.title + ' (' + paper.durationMin + ' min, ' + paper.marks + ' marks, ' + paper.questions + ' questions)');
      await click(page, '.oly-mock-start[data-paper-id="' + paper.id + '"]');
      await page.waitForSelector('.mock-lock', { timeout: 10000 });
      await waitText(page, 'Question 1 of ' + paper.questions);
      const timer0 = (await page.locator('.mock-timer').innerText()).trim();
      assert.match(timer0, /^\d{2}:\d{2}$/, track.code + ' timer should show mm:ss');
      await page.evaluate(() => window.ontask.test.advance(5));
      await page.waitForTimeout(650);
      const timer1 = (await page.locator('.mock-timer').innerText()).trim();
      assert.notEqual(timer1, timer0, track.code + ' timer should tick down');
      log(track.code + ': timer ticked ' + timer0 + ' -> ' + timer1 + ' inside Lesson Lock');
      await shot(page, 'persona-r8-' + track.id + '-lock');

      let clipboard = null;
      if (track.id === 'imo') {
        const sessionBefore = await page.evaluate(async () => (await window.ontask.getSnapshot()).activeLesson.sessionId);
        await click(page, '.mock-freebuff-btn');
        await page.waitForTimeout(500);
        clipboard = await page.evaluate(() => window.ontask.test.readClipboard());
        assert.match(clipboard.text, new RegExp(paper.title), 'Ask Freebuff message should include the paper title');
        assert.match(clipboard.text, /Question 1 of 5/, 'Ask Freebuff message should include the question number');
        assert.match(clipboard.text, /Question: /, 'Ask Freebuff message should include the question prompt');
        const sessionAfter = await page.evaluate(async () => (await window.ontask.getSnapshot()).activeLesson.sessionId);
        assert.equal(sessionAfter, sessionBefore, 'Ask Freebuff handoff must not end the mock paper');
        assert.equal(await page.locator('.mock-lock').count(), 1, 'mock lock must stay on after Ask Freebuff handoff');
        log('IMO: Ask Freebuff handoff copied a ready message and kept the lock on');
      }

      let expectedScore = 0;
      let wrongDone = false;
      let weakTopic = null;
      let weakLessonId = null;
      for (let i = 0; i < paper.questions; i++) {
        const q = await readMockQ(page);
        assert.ok(q, track.code + ' question ' + (i + 1) + ' should be readable');
        const makeWrong = !wrongDone && i === 1;
        let answer;
        if (makeWrong) {
          answer = q.kind === 'written' ? 'I do not know.' : '999999';
          wrongDone = true;
          weakTopic = q.topicTitle;
          weakLessonId = await page.evaluate(async () => {
            const snap = await window.ontask.getSnapshot();
            const p = snap.activeLesson.view;
            const paperObj = window.OnTaskMockPapers.getPaper(p.paperId);
            return paperObj.questions[p.currentIndex].lessonId;
          });
        } else {
          answer = q.kind === 'written' ? q.model : q.expected;
        }
        await submitMock(page, answer);
        const fb = await page.locator('.mock-feedback').innerText();
        if (makeWrong) {
          assert.match(fb, new RegExp('0 / ' + q.marks), track.code + ' wrong answer should score 0 / ' + q.marks);
          log(track.code + ' Q' + (i + 1) + ' deliberately wrong (' + q.topicTitle + '): 0 / ' + q.marks);
        } else {
          assert.match(fb, new RegExp(q.marks + ' / ' + q.marks), track.code + ' correct answer should score ' + q.marks + ' / ' + q.marks);
          expectedScore += q.marks;
          if (q.kind === 'written') assert.ok(await page.locator('.mock-points-live li.is-hit').count() >= 2, track.code + ' written answer should show earned key points');
        }
        if (i < paper.questions - 1) {
          await click(page, '[data-action="mockNext"]');
          await page.waitForSelector('.mock-answer-form', { timeout: 8000 });
          await waitText(page, 'Question ' + (i + 2) + ' of ' + paper.questions);
        } else {
          await click(page, '.mock-feedback [data-action="mockFinish"]');
        }
      }
      await page.waitForSelector('.mock-report', { timeout: 10000 });
      await waitText(page, 'Per-topic weaknesses');
      const reportText = await page.locator('.mock-report').innerText();
      assert.match(reportText, new RegExp(expectedScore + ' / ' + paper.marks), track.code + ' report should show ' + expectedScore + ' / ' + paper.marks);
      assert.match(reportText, /time taken/i, track.code + ' report should show time taken');
      assert.match(reportText, new RegExp(weakTopic.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), track.code + ' report should name the weak topic ' + weakTopic);
      const redoCount = await page.locator('.mock-redo-btn').count();
      assert.ok(redoCount >= 1, track.code + ' report should offer a redo button');
      const redoId = await page.locator('.mock-redo-btn').first().getAttribute('data-lesson-id');
      assert.ok(redoId && redoId.startsWith(track.id + '-'), track.code + ' redo button should point to a ' + track.code + ' lesson, got ' + redoId);
      await shot(page, 'persona-r8-' + track.id + '-report');

      const snap = await page.evaluate(async () => await window.ontask.getSnapshot());
      const attempt = snap.derived.mockHistory.find(a => a.paperId === paper.id);
      assert.ok(attempt, track.code + ' attempt should be saved in mock history');
      assert.equal(attempt.kind, 'mock');
      assert.equal(attempt.track, track.id);
      assert.equal(attempt.mock.score, expectedScore, track.code + ' saved score');
      assert.equal(attempt.mock.maxMarks, paper.marks, track.code + ' saved max marks');
      assert.equal(attempt.mock.timeUp, false, track.code + ' paper finished before time up');
      assert.ok(attempt.mock.timeTakenSeconds > 0, track.code + ' saved time taken');
      assert.ok(attempt.mock.weakTopics.some(w => w.topicTitle === weakTopic && w.lost > 0), track.code + ' saved weak topic');
      assert.ok(snap.derived.lessons.some(l => l.id === redoId), track.code + ' redo lesson exists in the bank');
      assert.ok(attempt.mock.results.some(r => r.kind === 'written' && r.points && r.points.length >= 2), track.code + ' written checklist saved');
      const savedCount = snap.derived.mockHistory.length;
      log(track.code + ': report ' + expectedScore + ' / ' + paper.marks + ' (' + attempt.mock.percent + '%), time ' + attempt.mock.timeTakenSeconds + ' s, weak topic ' + weakTopic + ', redo -> ' + redoId + ', attempts saved ' + savedCount);
      results.tracks.push({
        track: track.id, paperId: paper.id, paperCode: paper.paperCode, title: paper.title, score: expectedScore, maxMarks: paper.marks, percent: attempt.mock.percent,
        timeTakenSeconds: attempt.mock.timeTakenSeconds, timeLimitSeconds: attempt.mock.timeLimitSeconds, timeUp: attempt.mock.timeUp,
        weakTopics: attempt.mock.weakTopics.map(w => ({ topicTitle: w.topicTitle, lost: w.lost, total: w.total, lessonId: w.lessonId })),
        redoLessonId: redoId, redoButtons: redoCount, attemptsSaved: savedCount, timer: { before: timer0, after: timer1 },
        clipboardHandoff: clipboard ? { copied: true, hasTitle: true, hasQuestion: true } : null
      });
    }
    assert.equal(errors.length, 0, 'no console or page errors: ' + errors.join(' | '));
    results.errors = errors;
    results.pass = true;
    results.finishedAt = new Date().toISOString();
    log('PASS: one full mock paper per track sat, marked, reported, redo links checked and attempts saved. No console errors.');
  } catch (err) {
    results.error = err && err.message ? err.message : String(err);
    results.errors = errors;
    log('FAIL: ' + results.error);
    if (errors.length) log('Page errors: ' + errors.join(' | '));
    process.exitCode = 1;
  } finally {
    await app.close();
    fs.mkdirSync(OUT, { recursive: true });
    fs.writeFileSync(path.join(OUT, 'persona-r8-results.json'), JSON.stringify(results, null, 2));
    fs.writeFileSync(path.join(OUT, 'persona-r8.log'), logLines.join('\n') + '\n');
  }
}
main().catch(err => { console.error(err); process.exit(1); });
