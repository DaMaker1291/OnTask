'use strict';
/*
 * Round 51: launch the packaged OnTask app in NORMAL mode (not test mode).
 * This runs the real main-process start path, including makeAdapter() and
 * WindowsAdapter on Windows. Then it checks that the main screen is visible,
 * has its navigation, and shows no error text.
 *
 * Usage: node tests/ui/round51-packaged-start.js <path-to-OnTask.exe|OnTask>
 */
const path = require('path');
const fs = require('fs');
const os = require('os');
const { _electron: electron } = require('playwright-core');

const ERROR_TEXT = /could not open its local data|Class constructor|cannot be invoked without 'new'|Something went wrong\. Try again|TypeError\s*:/i;

(async function main() {
  const exeArg = process.argv[2] || process.env.ONTASK_PACKAGED_EXE || '';
  if (!exeArg) throw new Error('Pass the path to the packaged OnTask executable.');
  const exe = path.resolve(exeArg);
  if (!fs.existsSync(exe)) throw new Error('Packaged app not found at ' + exe);

  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r51-packaged-'));
  const profileDir = path.join(dataDir, 'profile');
  const env = Object.assign({}, process.env, {
    ELECTRON_DISABLE_SANDBOX: '1',
    ONTASK_DATA_DIR: dataDir,
    ONTASK_SEED: 'demo'
  });
  // Normal mode: do NOT set ONTASK_TEST_MODE. Test mode picks TestAdapter and
  // would not exercise the WindowsAdapter selection path.
  delete env.ONTASK_TEST_MODE;

  const args = ['--disable-gpu', '--user-data-dir=' + profileDir];
  if (process.platform === 'linux') args.unshift('--no-sandbox', '--disable-dev-shm-usage');

  const app = await electron.launch({ executablePath: exe, args: args, env: env, timeout: 60000 });
  const mainLog = [];
  try {
    const proc = app.process();
    if (proc) {
      if (proc.stdout) proc.stdout.on('data', function (d) { mainLog.push(String(d)); });
      if (proc.stderr) proc.stderr.on('data', function (d) { mainLog.push(String(d)); });
    }
  } catch (e) {}

  try {
    const page = await app.firstWindow({ timeout: 30000 });
    const rendererErrors = [];
    page.on('pageerror', function (e) { rendererErrors.push((e && e.message) || String(e)); });
    page.on('console', function (m) { if (m.type() === 'error') rendererErrors.push(m.text()); });

    // Wait for the app shell, or stop as soon as an error boot screen appears.
    await page.waitForFunction(function (rxSource) {
      const rx = new RegExp(rxSource, 'i');
      const shell = document.querySelector('.app-shell');
      const boot = document.querySelector('.boot');
      const text = document.body ? document.body.innerText : '';
      if (shell) return true;
      if (boot && rx.test(text)) return true;
      return false;
    }, ERROR_TEXT.source, { timeout: 120000 });

    const state = await page.evaluate(function (rxSource) {
      const rx = new RegExp(rxSource, 'i');
      const shell = document.querySelector('.app-shell');
      const boot = document.querySelector('.boot');
      const text = document.body ? document.body.innerText : '';
      return {
        shell: !!shell,
        shellVisible: !!(shell && shell.offsetParent !== null),
        boot: !!boot,
        bootText: boot ? String(boot.innerText || '').slice(0, 800) : '',
        errorMatch: (text.match(rx) || [''])[0],
        title: document.title,
        hasNav: !!document.querySelector('.sidebar nav, .mobile-nav'),
        hasToday: !!document.querySelector('[data-view="today"]'),
        text: text.slice(0, 500)
      };
    }, ERROR_TEXT.source);

    if (!state.shell || !state.shellVisible) {
      throw new Error('Main screen did not show.\nBoot text: ' + (state.bootText || state.text) + '\nMain process log: ' + mainLog.join('').slice(-2000));
    }
    if (state.boot) throw new Error('Boot/error screen is still on top: ' + state.bootText + '\nMain process log: ' + mainLog.join('').slice(-2000));
    if (state.errorMatch) throw new Error('Error text on main screen: ' + state.errorMatch + '\nScreen text: ' + state.text);
    if (rendererErrors.length) throw new Error('Renderer errors: ' + rendererErrors.join(' | '));

    // Let state updates settle, then confirm the main screen is still there and error-free.
    await new Promise(function (resolve) { setTimeout(resolve, 600); });
    const after = await page.evaluate(function (rxSource) {
      const rx = new RegExp(rxSource, 'i');
      const shell = document.querySelector('.app-shell');
      const boot = document.querySelector('.boot');
      const text = document.body ? document.body.innerText : '';
      return {
        shellVisible: !!(shell && shell.offsetParent !== null),
        boot: !!boot,
        errorMatch: (text.match(rx) || [''])[0]
      };
    }, ERROR_TEXT.source);
    if (!after.shellVisible || after.boot) throw new Error('Main screen disappeared after loading.');
    if (after.errorMatch) throw new Error('Error text appeared after loading: ' + after.errorMatch);
    if (!state.hasNav || !state.hasToday) throw new Error('Main screen is missing navigation or Today.');

    console.log(JSON.stringify({
      ok: true,
      exe: exe,
      normalMode: true,
      mainProcessStartPath: 'ok',
      mainScreenVisible: true,
      errorText: '',
      title: state.title,
      hasNav: state.hasNav,
      hasToday: state.hasToday
    }, null, 2));
  } catch (err) {
    const log = mainLog.join('').slice(-2000);
    if (log) console.error('Main process log:\n' + log);
    throw err;
  } finally {
    try { await app.close(); } catch (e) {}
    try { fs.rmSync(dataDir, { recursive: true, force: true }); } catch (e) {}
  }
})().catch(function (e) {
  console.error('PACKAGED_START_FAIL', e && e.stack ? e.stack : e);
  process.exit(1);
});
