'use strict';
/*
 * Package OnTask for Windows x64 with @electron/packager.
 *   node scripts/pack-win.js        (run on Windows; the GitHub workflow does this)
 * Output: out/win/OnTask-win32-x64/OnTask.exe and out/win/OnTask-win-x64.zip
 * The build is unsigned. It needs assets/icon.ico (run node scripts/make-ico.js first).
 */
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const { execFileSync } = require('child_process');
const { packager } = require('@electron/packager');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'out', 'win');
const ELECTRON_VERSION = require(path.join(ROOT, 'node_modules', 'electron', 'package.json')).version;

const IGNORE = [
  /^\/out($|\/)/, /^\/tests($|\/)/, /^\/scripts($|\/)/, /^\/docs($|\/)/, /^\/\.tools($|\/)/, /^\/\.git($|\/)/, /^\/\.github($|\/)/,
  /^\/node_modules($|\/)/, /^\/files($|\/)/, /^\/README\.md$/, /^\/package-lock\.json$/, /^\/\.gitignore$/
];

function openOnWindowsText() {
  return [
    'OnTask for Windows (x64) - how to open',
    '======================================',
    '',
    '1. Unzip this file. You get the OnTask-win32-x64 folder and this OPEN-ON-WINDOWS.txt.',
    '2. Keep the whole folder together. Make a shortcut to OnTask.exe if you want one on the desktop.',
    '3. First open: if Windows SmartScreen shows "Windows protected your PC", click More info, then Run anyway.',
    '   This build is not code signed, so Windows may warn on first run.',
    '4. On first run, either set up your workspace (write the unlock code on paper) or press Try a sample workspace.',
    '',
    'What works on Windows',
    '- Every lesson, past paper question, whiteboard, planner, timetable and countdown works the same as on macOS.',
    '- Focus sessions and Lesson Lock read the foreground window with Windows PowerShell (built into Windows),',
    '  close a blocked app with a normal close request, and bring OnTask back to the front.',
    '- Study apps OnTask can open on Windows: Calculator, Notepad (text editing), Word, PowerPoint and Excel, if installed.',
    '  OnTask includes no sound and no online account on either system.',
    '',
    'Limits on Windows',
    '- The macOS restart guard is not in the Windows build. OnTask still blocks closing its window during a session,',
    '  but it does not restart itself through a system service. It is a strong focus blocker, not a security boundary.',
    '- This build is unsigned and was packaged on a Windows build machine. Check the main lessons by hand the first time.',
    ''
  ].join('\n');
}

async function build() {
  fs.mkdirSync(OUT, { recursive: true });
  const icoPath = path.join(ROOT, 'assets', 'icon.ico');
  if (!fs.existsSync(icoPath)) throw new Error('Missing assets/icon.ico. Run: npm run make:ico');
  console.log('[pack-win] win32 x64 (Electron ' + ELECTRON_VERSION + ')');
  const appPaths = await packager({
    dir: ROOT, out: OUT, name: 'OnTask', platform: 'win32', arch: 'x64',
    electronVersion: ELECTRON_VERSION, overwrite: true, asar: { unpackDir: 'vendor/ocr' }, prune: false, quiet: true,
    icon: icoPath,
    appCopyright: 'OnTask. Local only. No sound.',
    win32metadata: {
      CompanyName: 'OnTask',
      FileDescription: 'OnTask focus lock and learning planner',
      ProductName: 'OnTask',
      InternalName: 'OnTask',
      OriginalFilename: 'OnTask.exe'
    },
    ignore: IGNORE
  });
  const appPath = appPaths[0];
  const folderName = path.basename(appPath);
  const exePath = path.join(appPath, 'OnTask.exe');
  if (!fs.existsSync(exePath)) throw new Error('Missing OnTask.exe in ' + appPath);
  const openText = openOnWindowsText();
  fs.writeFileSync(path.join(appPath, 'OPEN-ON-WINDOWS.txt'), openText);
  fs.writeFileSync(path.join(OUT, 'OPEN-ON-WINDOWS.txt'), openText);
  const asarPath = path.join(appPath, 'resources', 'app.asar');
  if (!fs.existsSync(asarPath)) throw new Error('Missing app.asar in ' + appPath);
  const appAsarSha256 = crypto.createHash('sha256').update(fs.readFileSync(asarPath)).digest('hex');
  const ocrDir = path.join(appPath, 'resources', 'app.asar.unpacked', 'vendor', 'ocr');
  if (!fs.existsSync(ocrDir)) throw new Error('Missing unpacked offline OCR folder in ' + appPath);

  const zipPath = path.join(OUT, 'OnTask-win-x64.zip');
  fs.rmSync(zipPath, { force: true });
  if (process.platform === 'win32') {
    execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command',
      "Compress-Archive -Path '" + folderName + "' -DestinationPath '" + path.basename(zipPath) + "' -Force"], { cwd: OUT, stdio: 'inherit' });
  } else {
    execFileSync('zip', ['-qry', path.basename(zipPath), folderName], { cwd: OUT, stdio: 'inherit' });
  }
  const size = fs.statSync(zipPath).size;
  const info = {
    when: new Date().toISOString(), electron: ELECTRON_VERSION, target: 'win32', builtOn: process.platform,
    built: [{ platform: 'win32', arch: 'x64', path: zipPath, sizeMB: Math.round(size / 1048576 * 10) / 10, codesign: 'none (unsigned)', appAsarSha256 }]
  };
  fs.writeFileSync(path.join(OUT, 'build-info.json'), JSON.stringify(info, null, 2));
  console.log('[pack-win] built ' + zipPath + ' (' + info.built[0].sizeMB + ' MB)');
  return info.built;
}

if (require.main === module) {
  build().catch((err) => { console.error('[pack-win] failed:', err && err.message ? err.message : err); process.exit(1); });
}
module.exports = { build, openOnWindowsText };
