'use strict';
/*
 * Round 7 student persona playtest. Acts as Shaurjesh, Year 11, in the real
 * Electron UI: opens the Olympiad hub, completes IMO, IChO and BIO lessons end
 * to end, uses the Ask box during the Lesson Lock (answer, hint that does not
 * leak, honest cannot-answer, Freebuff stays open), gets one wrong answer
 * re-taught, and runs fresh generated IMO and IChO practice.
 * Writes out/persona-r7-results.json and out/persona-r7.log.
 * Run: ONTASK_DISPLAY_NUM=92 .tools/run-with-display.sh node scripts/persona-playtest-r7.js
 */
const path = require('path');
const fs = require('fs');
const os = require('os');
const assert = require('assert');
const { _electron: electron } = require('playwright-core');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'out');
const LessonCore = require(path.join(ROOT, 'src', 'core', 'lesson'));

function tmpDir(prefix) { return fs.mkdtempSync(path.join(os.tmpdir(), prefix || 'ontask-persona-r7-')); }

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
async function ask(page, q) {
  await fill(page, '#lesson-ask', q);
  await click(page, 'form[data-form="lessonAsk"] button[type="submit"]');
  await page.waitForSelector('#ll-ask-result .ll-ask-card', { timeout: 5000 });
  await page.waitForTimeout(120);
  return await page.locator('#ll-ask-result').innerText();
}
async function goHub(page) {
  await click(page, '[data-action="go"][data-view="olympiad"]');
  await waitText(page, 'Olympiad hub');
  await page.waitForSelector('.oly-track-card', { timeout: 8000 });
}
async function selectTrack(page, track) {
  await click(page, '.oly-track-card[data-track="' + track + '"]');
  await page.waitForTimeout(250);
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const log = [];
  const say = (s) => { log.push(s); console.log(s); };
  const { app, page, errors } = await launch();
  const plan = [
    { track: 'imo', id: 'imo-nt-modular', query: 'What is modular arithmetic?', askExpect: /modular arithmetic|remainder/i, hint: true, unsupported: true, wrongOnce: true, freebuff: true },
    { track: 'imo', id: 'imo-comb-pigeonhole', query: 'What does pigeonhole principle mean?', askExpect: /boxes|pigeons/i, hint: true },
    { track: 'imo', generate: 'IMO counting', expectTitle: /counting|congruence|gcd|pigeonhole|am-gm|vieta|modular/i },
    { track: 'icho', id: 'icho-stoich-titration', query: 'What is a titration?', askExpect: /titration|volumetric|known concentration/i, hint: true },
    { track: 'icho', id: 'icho-thermo-gibbs', query: 'What is Gibbs free energy?', askExpect: /G = H - TS|H - TS|spontaneous/i },
    { track: 'icho', generate: 'IChO buffer pH', expectTitle: /buffer|pH|titration|faraday|equilibrium|calorimetry|ideal gas|first-order/i },
    { track: 'bio', id: 'bio-graph-shortest', query: 'What is Dijkstra?', askExpect: /shortest path|priority queue|non-negative/i, hint: true },
    { track: 'bio', id: 'bio-prob-mock', query: 'What is Kadane algorithm?', askExpect: /maximum subarray|linear-time|Kadane/i }
  ];
  const report = { when: new Date().toISOString(), persona: 'Shaurjesh, Year 11 (IMO 2028 / UKChO / BIO)', lessons: [], errors: [], ok: false };
  try {
    await page.waitForSelector('.app-shell');
    await goHub(page);
    const hubStart = await page.evaluate(() => document.body.innerText);
    assert.match(hubStart, /0 \/ 36 lessons complete/, 'fresh hub progress should start at 0 / 36');
    let expectedSessions = 0;
    for (const run of plan) {
      const rec = { track: run.track, mode: run.generate ? 'generated' : 'taught', requested: run.generate || run.id };
      await goHub(page);
      await selectTrack(page, run.track);
      if (run.generate) {
        await click(page, '.oly-quick button[data-topic="' + run.generate + '"]');
      } else {
        await click(page, '.oly-topic[data-lesson-id="' + run.id + '"]');
      }
      await page.waitForSelector('.lesson-lock', { timeout: 10000 });
      await waitText(page, 'Worked example');
      await waitText(page, 'Ask about this lesson');
      const snap = await page.evaluate(async () => await window.ontask.getSnapshot());
      const activeLesson = snap.activeLesson.lesson;
      rec.title = activeLesson.title;
      rec.source = activeLesson.source;
      rec.generator = activeLesson.generator || '';
      rec.track = activeLesson.track;
      assert.equal(snap.flags.phase, 'locked', run.track + ': lesson should be locked');
      assert.equal(snap.flags.lessonActive, true);
      assert.equal(activeLesson.track, run.track, run.requested + ': track should be kept in the lock');
      if (run.generate) {
        assert.equal(activeLesson.source, 'generated', run.generate + ': should be generated');
        assert.match(activeLesson.title, run.expectTitle);
        assert.ok(activeLesson.accuracyNote && /Generated olympiad-style practice/.test(activeLesson.accuracyNote), 'generated practice needs an honest note');
        assert.equal(await page.locator('.ll-gen-note').count(), 1);
      }
      if (run.freebuff) {
        await page.evaluate(() => window.ontask.test.setFront({ name: 'Freebuff', bundleId: 'com.freebuff.app', pid: 9301 }));
        const fbSnap = await page.evaluate(async () => await window.ontask.getSnapshot());
        assert.equal(fbSnap.flags.phase, 'locked', 'Freebuff must not unlock the lesson');
        assert.equal(fbSnap.flags.lessonActive, true);
        assert.equal(fbSnap.flags.warning, null, 'Freebuff must stay allowed');
      }
      if (run.query) {
        const askText = await ask(page, run.query);
        assert.match(askText, run.askExpect, run.requested + ': Ask answer should be relevant, got: ' + askText.slice(0, 180));
        assert.ok(askText.length > 30);
        rec.ask = run.query;
        rec.askAnswered = true;
        if (run.askExpect && await page.locator('#ll-ask-result .ll-ask-card.is-answer').count() === 0) {
          assert.fail(run.requested + ': Ask should show an answer card');
        }
      }
      let wrongDone = false; let guard = 0; const stages = [];
      while (guard++ < 140) {
        const cur = await lessonCurrent(page);
        if (!cur) throw new Error(run.requested + ': lesson ended unexpectedly');
        stages.push(cur.stage + (cur.tries ? ':t' + cur.tries : ''));
        if (cur.stage === 'done') break;
        if (cur.stage === 'teach' || cur.stage === 'recap') { await click(page, '[data-action="lessonAdvance"]'); continue; }
        if (cur.stage === 'question' || cur.stage === 'final') {
          if (run.hint && !rec.hintChecked && cur.stage === 'question') {
            const hintText = await ask(page, 'Give me a hint');
            assert.equal(await page.locator('#ll-ask-result .ll-ask-card.is-hint').count(), 1, run.requested + ': hint card');
            const hintAnswer = await page.locator('#ll-ask-result .ll-ask-answer').innerText();
            const ans = String(cur.q.answer).trim();
            if (cur.q.type === 'numeric' || cur.q.type === 'typed') {
              const re = new RegExp('(^|[^a-z0-9.])' + ans.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-z0-9.]|$)', 'i');
              assert.ok(!re.test(hintAnswer), run.requested + ': hint leaked the marked answer: ' + hintAnswer);
            }
            rec.hintChecked = true;
            rec.hint = hintAnswer.slice(0, 140);
          }
          if (run.unsupported && !rec.unsupportedChecked) {
            const unText = await ask(page, 'What is the capital of France?');
            assert.equal(await page.locator('#ll-ask-result .ll-ask-card.is-unsupported').count(), 1, 'unrelated question should be refused');
            assert.match(unText, /cannot answer/i);
            assert.match(unText, /Freebuff/i);
            assert.match(unText, /re-read step \d+/i);
            const before = await page.evaluate(async () => (await window.ontask.getSnapshot()).activeLesson.sessionId);
            await click(page, '#ll-ask-result [data-action="openAllowedApp"]');
            await page.waitForTimeout(300);
            const afterSnap = await page.evaluate(async () => await window.ontask.getSnapshot());
            assert.equal(afterSnap.activeLesson.sessionId, before, 'opening Freebuff from Ask must not end the lesson');
            assert.equal(afterSnap.flags.phase, 'locked');
            assert.equal(afterSnap.flags.lessonActive, true);
            rec.unsupportedChecked = true;
            rec.unsupported = unText.replace(/\s+/g, ' ').slice(0, 220);
          }
          if (run.wrongOnce && !wrongDone && cur.stage === 'question') {
            wrongDone = true;
            await answer(page, cur.q, 'wrong');
            await page.waitForSelector('.ll-feedback.is-wrong', { timeout: 8000 });
            const fb = await page.evaluate(() => document.body.innerText);
            assert.match(fb, /another way/i, run.requested + ': wrong answer should re-teach');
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
        throw new Error(run.requested + ': unexpected lesson stage ' + cur.stage);
      }
      assert.ok(guard < 140, run.requested + ': lesson did not reach done');
      await page.waitForSelector('.ll-done', { timeout: 8000 });
      rec.stages = stages.join(' > ');
      rec.wrongOnce = !!wrongDone;
      await click(page, '[data-action="lessonFinish"]');
      await page.waitForSelector('.lessons-page', { timeout: 10000 });
      expectedSessions += 1;
      const sessions = await page.evaluate(async () => (await window.ontask.getSnapshot()).data.lessonSessions);
      assert.equal(sessions.length, expectedSessions, run.requested + ': lesson session should be saved');
      const saved = sessions.find(s => s.lessonId === activeLesson.id && s.completed);
      assert.ok(saved, run.requested + ': completed lesson should be recorded');
      assert.equal(saved.track, run.track, run.requested + ': saved history should keep the track');
      rec.completed = true;
      report.lessons.push(rec);
      say('OK  ' + run.track.toUpperCase() + ' — ' + rec.title + ' [' + rec.source + (rec.generator ? ', ' + rec.generator : '') + (rec.ask ? ', Ask answered' : '') + (rec.hintChecked ? ', hint checked' : '') + (rec.unsupportedChecked ? ', cannot-answer + Freebuff checked' : '') + ']');
    }
    await goHub(page);
    const hub = await page.evaluate(() => document.body.innerText);
    assert.match(hub, /2 \/ 36 lessons complete/, 'IMO hub should show 2 taught IMO lessons complete');
    const finalSnap = await page.evaluate(async () => await window.ontask.getSnapshot());
    report.sessions = finalSnap.data.lessonSessions.length;
    report.customLessons = finalSnap.data.customLessons.length;
    report.errors = errors;
    assert.deepEqual(errors, [], 'no console or page errors during the playtest');
    assert.equal(finalSnap.flags.lessonActive, false, 'no lesson should remain active after the playtest');
    assert.ok(report.lessons.length >= 6, 'persona should complete at least 6 olympiad lessons');
    assert.equal(report.lessons.filter(r => r.track === 'imo' && r.mode === 'taught').length, 2);
    assert.equal(report.lessons.filter(r => r.track === 'icho' && r.mode === 'taught').length, 2);
    assert.equal(report.lessons.filter(r => r.track === 'bio').length, 2);
    assert.equal(report.lessons.filter(r => r.mode === 'generated').length, 2);
    assert.ok(report.lessons.some(r => r.askAnswered), 'Ask should have been used during the lock');
    report.ok = true;
  } catch (e) {
    report.errors = errors;
    report.failure = e && e.stack ? e.stack : String(e);
    say('FAIL  ' + (e && e.message ? e.message : String(e)));
    process.exitCode = 1;
  } finally {
    await app.close();
    fs.writeFileSync(path.join(OUT, 'persona-r7-results.json'), JSON.stringify(report, null, 2));
    fs.writeFileSync(path.join(OUT, 'persona-r7.log'), log.join('\n') + '\n');
  }
  say(report.ok ? ('PERSONA PASS: ' + report.lessons.length + ' olympiad lessons completed end to end') : 'PERSONA FAILED');
}
main().catch(e => { console.error(e); process.exit(1); });
