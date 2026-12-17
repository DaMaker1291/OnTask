'use strict';
/*
 * Round 6 student persona playtest. Acts as a Year 11 student in the real
 * Electron UI: searches the Lesson Lock browser, starts built-in and generated
 * lessons across 14 subjects, answers like a student (with one wrong answer to
 * check re-teaching), finishes each lesson and confirms the saved history.
 * Writes out/persona-r6-results.json and out/persona-r6.log.
 * Run: ONTASK_DISPLAY_NUM=92 .tools/run-with-display.sh node scripts/persona-playtest-r6.js
 */
const path = require('path');
const fs = require('fs');
const os = require('os');
const assert = require('assert');
const { _electron: electron } = require('playwright-core');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'out');
const LessonCore = require(path.join(ROOT, 'src', 'core', 'lesson'));

function tmpDir(prefix) { return fs.mkdtempSync(path.join(os.tmpdir(), prefix || 'ontask-persona-')); }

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
async function fill(page, sel, value) {
  const loc = page.locator(sel).filter({ visible: true }).first();
  await loc.waitFor({ state: 'visible', timeout: 8000 });
  await loc.fill(value);
}
async function waitText(page, needle, timeout) {
  await page.waitForFunction((s) => document.body.innerText.toLowerCase().includes(String(s).toLowerCase()), needle, { timeout: timeout || 8000 });
}
async function lessonCurrent(page) {
  const snap = await page.evaluate(async () => await window.ontask.getSnapshot());
  const p = snap.activeLesson;
  if (!p || !p.lesson || !p.view) return null;
  const st = p.view.stage, sess = p.session || {};
  let q = null;
  if (st === 'question' || st === 'final') q = st === 'final' ? p.lesson.finalCheck : (((p.lesson.steps || [])[sess.stepIndex] || {}).question || null);
  return { stage: st, stepNumber: p.view.stepNumber, totalSteps: p.view.totalSteps, tries: p.view.tries, q: q ? { type: q.type, answer: LessonCore.displayAnswer(LessonCore.normalizeQuestion(q)), options: q.options || [], answerIndex: Number(q.answer) || 0 } : null };
}
async function answer(page, q, mode) {
  if (q.type === 'choice') {
    const n = q.options.length || 2;
    const idx = mode === 'wrong' ? (q.answerIndex + 1) % n : q.answerIndex;
    await page.locator('.ll-choice').nth(idx).click();
  } else {
    const val = mode === 'wrong' ? (q.type === 'numeric' ? '999999' : 'zzzz completely wrong') : q.answer;
    await page.locator('#lesson-answer').fill(String(val));
  }
  await page.locator('form[data-form="lessonAnswer"] button[type="submit"]').click();
  await page.waitForSelector('.ll-feedback', { timeout: 8000 });
  await page.waitForTimeout(180);
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const log = [];
  const say = (s) => { log.push(s); console.log(s); };
  const { app, page, errors } = await launch();
  const plan = [
    { subject: 'Chemistry', topic: 'GCSE chemistry moles', mode: 'bank', wrongOnce: true },
    { subject: 'Mathematics', topic: 'fractions', mode: 'generate' },
    { subject: 'Physics', topic: 'ohms law', mode: 'generate' },
    { subject: 'Biology', topic: 'quadrats', mode: 'generate' },
    { subject: 'English Literature', topic: 'English literature Macbeth ambition', mode: 'bank' },
    { subject: 'History', topic: 'Cuban Missile Crisis', mode: 'generate' },
    { subject: 'Geography', topic: 'development gap', mode: 'bank' },
    { subject: 'Computer Science', topic: 'Python loops', mode: 'bank' },
    { subject: 'Spanish', topic: 'Spanish preterite', mode: 'bank' },
    { subject: 'French', topic: 'French future tense', mode: 'bank' },
    { subject: 'Religious Studies', topic: 'Sikh beliefs', mode: 'generate' },
    { subject: 'Economics', topic: 'market failure', mode: 'generate' },
    { subject: 'Art', topic: 'Pop Art', mode: 'generate' },
    { subject: 'Music', topic: 'Baroque music', mode: 'generate' }
  ];
  const report = { when: new Date().toISOString(), lessons: [], errors: [], ok: false };
  try {
    await page.waitForSelector('.app-shell');
    await click(page, '[data-action="go"][data-view="lessons"]');
    await waitText(page, 'built-in lessons work offline');
    let expectedSessions = 0;
    for (const run of plan) {
      const rec = { subject: run.subject, topic: run.topic, mode: run.mode };
      await fill(page, '#lesson-topic', run.topic);
      await page.waitForTimeout(250);
      if (run.mode === 'generate') {
        await page.waitForSelector('.lesson-gen-card', { timeout: 8000 });
        const genText = await page.locator('.lesson-gen-card').innerText();
        rec.generatorCard = genText.replace(/\s+/g, ' ').slice(0, 240);
        await click(page, '.lesson-gen-card');
      } else {
        await page.waitForSelector('.lesson-results .lesson-card', { timeout: 8000 });
        const cardText = await page.locator('.lesson-results .lesson-card').first().innerText();
        rec.cardText = cardText.replace(/\s+/g, ' ').slice(0, 220);
        await page.locator('.lesson-results .lesson-card').first().click();
        await page.waitForTimeout(250);
      }
      await page.waitForSelector('.lesson-lock', { timeout: 10000 });
      await waitText(page, 'Worked example');
      let snap = await page.evaluate(async () => await window.ontask.getSnapshot());
      const activeLesson = snap.activeLesson.lesson;
      rec.title = activeLesson.title;
      rec.level = activeLesson.level;
      rec.source = activeLesson.source;
      rec.generator = activeLesson.generator || '';
      rec.hasNote = !!(activeLesson.accuracyNote && activeLesson.accuracyNote.length > 10);
      assert.equal(snap.flags.phase, 'locked', run.topic + ': lesson should be locked');
      assert.equal(snap.flags.lessonActive, true);
      if (run.mode === 'generate') {
        assert.equal(activeLesson.source, 'generated', run.topic + ': generated mode should store a generated lesson');
        assert.ok(activeLesson.accuracyNote && activeLesson.accuracyNote.length > 15, run.topic + ': generated lesson needs an honesty/accuracy note');
        const noteVisible = await page.locator('.ll-gen-note').count();
        assert.ok(noteVisible === 1, run.topic + ': generated note should be visible in the lesson lock');
      }
      if (run.subject && activeLesson.subject !== run.subject) {
        rec.subjectMismatch = 'expected ' + run.subject + ' got ' + activeLesson.subject;
      }
      let wrongDone = false; let guard = 0; const stages = [];
      while (guard++ < 120) {
        const cur = await lessonCurrent(page);
        if (!cur) throw new Error(run.topic + ': lesson ended unexpectedly');
        stages.push(cur.stage + (cur.tries ? ':t' + cur.tries : ''));
        if (cur.stage === 'done') break;
        if (cur.stage === 'teach' || cur.stage === 'recap') { await click(page, '[data-action="lessonAdvance"]'); continue; }
        if (cur.stage === 'question' || cur.stage === 'final') {
          if (run.wrongOnce && !wrongDone && cur.stage === 'question') {
            wrongDone = true;
            await answer(page, cur.q, 'wrong');
            await page.waitForSelector('.ll-feedback.is-wrong', { timeout: 8000 });
            const fb = await page.evaluate(() => document.body.innerText);
            assert.match(fb, /another way/i, run.topic + ': wrong answer should re-teach');
            assert.ok(!/final answer/i.test(fb), 'wrong first try should not reveal the answer');
            await click(page, '[data-action="lessonAdvance"]');
            await page.waitForSelector('.ll-answer-form');
            await waitText(page, 'attempt 2 of 3');
            continue;
          }
          await answer(page, cur.q, 'right');
          await page.waitForSelector('.ll-feedback.is-correct, .ll-feedback.is-reveal', { timeout: 8000 });
          continue;
        }
        if (cur.stage === 'feedback' || cur.stage === 'finalFeedback') { await click(page, '[data-action="lessonAdvance"]'); continue; }
        throw new Error(run.topic + ': unexpected lesson stage ' + cur.stage);
      }
      assert.ok(guard < 120, run.topic + ': lesson did not reach done');
      await page.waitForSelector('.ll-done', { timeout: 8000 });
      rec.stages = stages.join(' > ');
      rec.wrongOnce = !!run.wrongOnce;
      const doneSnap = await page.evaluate(async () => await window.ontask.getSnapshot());
      rec.firstTryCorrect = doneSnap.activeLesson.view.totalSteps ? doneSnap.activeLesson.lesson.steps.length + 1 - (run.wrongOnce ? 1 : 0) : 0;
      await click(page, '[data-action="lessonFinish"]');
      await page.waitForSelector('.lessons-page', { timeout: 10000 });
      expectedSessions += 1;
      const sessions = await page.evaluate(async () => (await window.ontask.getSnapshot()).data.lessonSessions);
      assert.equal(sessions.length, expectedSessions, run.topic + ': lesson session should be saved');
      const saved = sessions.find(s => s.lessonId === activeLesson.id && s.completed);
      assert.ok(saved, run.topic + ': completed lesson should be recorded in history');
      rec.savedTitle = saved.title;
      rec.completed = true;
      report.lessons.push(rec);
      say('OK  ' + run.subject + ' — ' + rec.title + ' [' + rec.source + (rec.generator ? ', ' + rec.generator : '') + ']');
    }
    await click(page, '[data-action="go"][data-view="progress"]');
    await page.waitForTimeout(400);
    const finalSnap = await page.evaluate(async () => await window.ontask.getSnapshot());
    report.sessions = finalSnap.data.lessonSessions.length;
    report.customLessons = finalSnap.data.customLessons.length;
    report.errors = errors;
    assert.deepEqual(errors, [], 'no console or page errors during the playtest');
    assert.equal(finalSnap.flags.lessonActive, false, 'no lesson should remain active after the playtest');
    assert.ok(report.lessons.length >= 10, 'persona should complete at least 10 subject lessons');
    report.ok = true;
  } catch (e) {
    report.errors = errors;
    report.failure = e && e.stack ? e.stack : String(e);
    say('FAIL  ' + (e && e.message ? e.message : String(e)));
    process.exitCode = 1;
  } finally {
    await app.close();
    fs.writeFileSync(path.join(OUT, 'persona-r6-results.json'), JSON.stringify(report, null, 2));
    fs.writeFileSync(path.join(OUT, 'persona-r6.log'), log.join('\n') + '\n');
  }
  say(report.ok ? ('PERSONA PASS: ' + report.lessons.length + ' subject lessons completed end to end') : 'PERSONA FAILED');
}
main();
