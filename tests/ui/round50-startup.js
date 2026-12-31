'use strict';
/*
 * Round 50 UI check: normal (non-test-mode) cold start shows the window at
 * once, the past-paper library loads from the saved folder instead of hanging,
 * and a failed folder scan shows an error instead of a forever scanning note.
 * Run under a virtual display:
 *   .tools/run-with-display.sh node tests/ui/round50-startup.js
 */
const path = require('path');
const fs = require('fs');
const os = require('os');
const assert = require('assert');
const { _electron: electron } = require('playwright-core');

const ROOT = path.resolve(__dirname, '..', '..');

(async function main() {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r50-start-data-'));
  const papersDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r50-start-papers-'));
  fs.writeFileSync(path.join(dataDir, 'past-paper-mode.json'), JSON.stringify({ lastFolder: papersDir }));
  const badFolderFile = path.join(dataDir, 'not-a-folder.txt');
  fs.writeFileSync(badFolderFile, 'not a folder');
  const names = [
    'Biology 2023 June Paper 1.pdf', 'Biology 2023 June Paper 1 MS.pdf',
    'Biology 2023 June Paper 2.pdf', 'Biology 2023 June Paper 2 MS.pdf',
    'Chemistry 2023 June Paper 1.pdf', 'Chemistry 2023 June Paper 1 MS.pdf'
  ];
  names.forEach(function (name, i) {
    fs.writeFileSync(path.join(papersDir, name), '%PDF-1.4\n% dummy file ' + i + '\n');
  });

  const startedAt = Date.now();
  const app = await electron.launch({
    executablePath: path.join(ROOT, 'node_modules', 'electron', 'dist', 'electron'),
    args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--user-data-dir=' + path.join(dataDir, 'profile'), ROOT],
    env: { ...process.env, ELECTRON_DISABLE_SANDBOX: '1', ONTASK_DATA_DIR: dataDir, ONTASK_SEED: 'demo' },
    timeout: 45000
  });
  try {
    const page = await app.firstWindow({ timeout: 15000 });
    const windowMs = Date.now() - startedAt;
    const visibleNow = await app.evaluate(function ({ BrowserWindow }) {
      const wins = BrowserWindow.getAllWindows();
      const w = wins && wins[0];
      return { count: wins ? wins.length : 0, visible: !!(w && w.isVisible()) };
    });
    assert.ok(visibleNow.count >= 1, 'a window exists right after launch');
    assert.equal(visibleNow.visible, true, 'the normal-launch window is visible without waiting for the renderer');
    assert.ok(windowMs < 15000, 'window appeared quickly (' + windowMs + ' ms)');

    // The static boot markup must be in the loaded page before the app shell;
    // if the machine was fast enough to finish boot, the shell counts too.
    const pageHasBootOrShell = await page.evaluate(function () {
      return !!(document.querySelector('.boot') || document.querySelector('.app-shell'));
    });
    assert.equal(pageHasBootOrShell, true);

    await page.waitForSelector('.app-shell', { timeout: 90000 });
    const shellMs = Date.now() - startedAt;

    await page.click('[data-action="go"][data-view="pastpapers"]');
    await page.waitForFunction(function () {
      const P = window.PastPapersUI && window.PastPapersUI.state;
      return P && P.loaded && !P.scanning && !P.loading && P.papers && P.papers.length === 3 && !P.folderError;
    }, null, { timeout: 30000 });
    const libraryMs = Date.now() - startedAt;
    const lib = await page.evaluate(function () {
      const P = window.PastPapersUI.state;
      return {
        loaded: P.loaded,
        scanning: P.scanning,
        error: P.folderError || '',
        papers: P.papers.map(function (p) { return { name: p.name, subject: p.subject, scheme: p.scheme && p.scheme.name }; }),
        rows: document.querySelectorAll('.pp-paper-row').length,
        body: document.body.innerText
      };
    });
    assert.equal(lib.loaded, true);
    assert.equal(lib.scanning, false);
    assert.equal(lib.error, '');
    assert.equal(lib.papers.length, 3);
    assert.equal(lib.rows, 3);
    assert.ok(lib.papers.every(function (p) { return !!p.scheme; }), 'all 3 papers paired with their mark schemes');
    assert.doesNotMatch(lib.body, /Scanning PDFs and sorting past papers…/, 'library is not stuck on the scanning note');

    // A failed scan must show a clear error and stop scanning.
    await page.evaluate(function (badPath) {
      window.PastPapersUI.state.folderError = '';
      window.PastPapersUI.state.lastFolder = badPath;
    }, badFolderFile);
    await page.click('[data-action="ppRefreshFolder"]');
    await page.waitForFunction(function () {
      const P = window.PastPapersUI.state;
      return P.loaded && !P.scanning && !!P.folderError;
    }, null, { timeout: 15000 });
    const failed = await page.evaluate(function () {
      const P = window.PastPapersUI.state;
      const err = document.querySelector('.pp-folder-card .pp-inline-error');
      return {
        scanning: P.scanning,
        error: P.folderError || '',
        shown: !!(err && !err.hidden && err.textContent.trim()),
        body: document.body.innerText
      };
    });
    assert.equal(failed.scanning, false);
    assert.match(failed.error, /not a folder|folder could not be read/i);
    assert.equal(failed.shown, true, 'failed scan error is visible in the folder card');
    assert.doesNotMatch(failed.body, /Scanning PDFs and sorting past papers…/, 'failed scan does not leave the scanning note on screen');

    console.log(JSON.stringify({
      ok: true,
      windowVisibleMs: windowMs,
      appShellMs: shellMs,
      libraryLoadedMs: libraryMs,
      papers: lib.papers.map(function (p) { return p.name; }),
      failedScanError: failed.error
    }, null, 2));
  } finally {
    await app.close();
  }
})().catch(function (e) { console.error(e && e.stack ? e.stack : e); process.exit(1); });
