'use strict';
/*
 * Package OnTask with @electron/packager.
 *   node scripts/pack.js linux
 *   node scripts/pack.js mac      (unsigned arm64 + x64 zips, built on any OS)
 */
const path = require('path');
const fs = require('fs');
const { execFileSync } = require('child_process');
const crypto = require('crypto');
const { packager } = require('@electron/packager');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'out');
const ELECTRON_VERSION = require(path.join(ROOT, 'node_modules', 'electron', 'package.json')).version;

const IGNORE = [
  /^\/out($|\/)/, /^\/tests($|\/)/, /^\/scripts($|\/)/, /^\/docs($|\/)/, /^\/\.tools($|\/)/, /^\/\.git($|\/)/,
  /^\/node_modules($|\/)/, /^\/files($|\/)/, /^\/README\.md$/, /^\/package-lock\.json$/, /^\/\.gitignore$/
];

function zipEntries(cwd, entries, zipPath) {
  fs.rmSync(zipPath, { force: true });
  execFileSync('zip', ['-qry', zipPath].concat(entries), { cwd: cwd, stdio: 'inherit' });
  return zipPath;
}
function macBundlePath(appPath) {
  if (appPath.endsWith('.app')) return appPath;
  const found = fs.readdirSync(appPath).filter(n => n.endsWith('.app'));
  if (!found.length) throw new Error('No .app bundle found in ' + appPath);
  return path.join(appPath, found[0]);
}
function openOnMacText(arch, signed) {
  return [
    'OnTask for macOS (' + arch + ') - how to open',
    '================================================',
    '',
    '1. Unzip this file. You get OnTask.app and this OPEN-ON-MAC.txt.',
    '2. Drag OnTask.app to Applications.',
    '3. First open: right-click OnTask.app and choose Open, then Open again.',
    '   If macOS still blocks it, open Terminal and run:',
    '       xattr -dr com.apple.quarantine /Applications/OnTask.app',
    '   Then run the ad-hoc signature if one is not already in place:',
    '       codesign --force --deep --sign - /Applications/OnTask.app',
    '   and right-click Open OnTask.app again.',
    signed
      ? 'This build was ad-hoc signed with codesign --sign - on macOS.'
      : 'This build was made in a Linux container, so it is NOT ad-hoc signed and was not launched on macOS here. Run the codesign command above on the Mac if macOS asks.',
    '',
    '4. On first run, set up your workspace (write the unlock code on paper) or try the sample workspace.',
    '',
    'Trial Revision Planner (18 Dec 2026 to 21 Jan 2027)',
    '- Open Planner in the left bar or on the mobile nav. The Today card shows the next block, exam countdowns and competition countdowns.',
    '- Default Week A / Week B timetable matches the school timetable from the screenshot; edit any slot in the timetable editor and save. Study blocks never sit over a school lesson or exam.',
    '- Every block opens its exact OnTask lesson, generated lesson or mock paper. Missed blocks move to a free slot within 3 days.',
    '- All times are local. No sound. Works offline. The next block and countdowns also show inside Lesson Lock.',
    '',
    'Whiteboard answers (write with a pen on the Surface)',
    '- On any lesson question or mock paper question press "Write your answer". OnTask starts a local whiteboard server on this Mac (no Vercel, no internet).',
    '- On the Surface (same Wi-Fi), open the Wi-Fi address shown in the whiteboard panel (http://<Mac-IP>:<port>/whiteboard?token=...). If macOS asks, allow incoming connections for OnTask (node/Electron) on your private network.',
    '- Pen, eraser, undo, clear and Done work with a Surface pen, mouse or trackpad. The ink PNG comes back to OnTask and is kept with the answer.',
    '- HONEST LIMIT: offline handwriting reading is not accurate enough in this build, so OnTask does NOT guess marks from ink. After pressing Done, OnTask shows this gap plainly. Type the answer you wrote to mark it point by point against the mark scheme, or send the ink image to Freebuff (clipboard + Freebuff opens under the lock).',
    '- On Done with a typed answer: 6-mark biology awards each mark-scheme point, lists missing points, teaches them, and offers the question again. Numeric answers check value and unit. Proofs check rubric rows. Every marked whiteboard answer is saved in Lessons > Whiteboard answers.',
    '',
    'Limits: OnTask is a strong focus blocker, not a security boundary. Handwriting OCR is not included. Local whiteboard uses a per-session token and only accepts ink on the local network; close the whiteboard when finished.',
    ''
  ].join('\n');
}

async function build(target) {
  const platform = target === 'mac' ? 'darwin' : 'linux';
  const arches = target === 'mac' ? ['arm64', 'x64'] : ['x64'];
  const outRoot = path.join(OUT, target === 'mac' ? 'mac' : 'linux');
  fs.mkdirSync(outRoot, { recursive: true });
  const built = [];
  for (const arch of arches) {
    console.log('[pack] ' + platform + ' ' + arch + ' (Electron ' + ELECTRON_VERSION + ')');
    const appPaths = await packager({
      dir: ROOT, out: outRoot, name: 'OnTask', platform: platform, arch: arch,
      electronVersion: ELECTRON_VERSION, overwrite: true, asar: true, prune: false, quiet: true,
      icon: platform === 'darwin' ? path.join(ROOT, 'assets', 'icon.icns') : path.join(ROOT, 'assets', 'icon.png'),
      appBundleId: 'com.ontask.app', appCategoryType: 'public.app-category.education',
      extendInfo: {
        CFBundleDisplayName: 'OnTask',
        NSHumanReadableCopyright: 'OnTask for Shaurjesh. Local only. No sound.',
        LSMinimumSystemVersion: '11.0',
        NSHighResolutionCapable: true
      },
      ignore: IGNORE
    });
    const appPath = appPaths[0];
    let artifact = appPath;
    let codesign = 'not needed';
    let appAsarSha256 = null;
    let openOnMacPath = null;
    if (platform === 'darwin') {
      const bundlePath = macBundlePath(appPath);
      if (process.platform === 'darwin') {
        execFileSync('codesign', ['--force', '--deep', '--sign', '-', bundlePath], { stdio: 'inherit' });
        codesign = 'ad-hoc (codesign --force --deep --sign -)';
        console.log('[pack] ad-hoc signed ' + bundlePath);
      } else {
        codesign = 'skipped: ad-hoc codesign needs macOS (built on ' + process.platform + ')';
        console.log('[pack] WARNING: ' + codesign);
      }
      const openText = openOnMacText(arch, process.platform === 'darwin');
      openOnMacPath = path.join(outRoot, 'OPEN-ON-MAC.txt');
      fs.writeFileSync(openOnMacPath, openText);
      const resDir = path.join(bundlePath, 'Contents', 'Resources');
      if (!fs.existsSync(resDir)) throw new Error('Missing Resources folder in ' + bundlePath);
      fs.writeFileSync(path.join(resDir, 'OPEN-ON-MAC.txt'), openText);
      const asarPath = path.join(resDir, 'app.asar');
      if (!fs.existsSync(asarPath)) throw new Error('Missing app.asar in ' + bundlePath);
      appAsarSha256 = crypto.createHash('sha256').update(fs.readFileSync(asarPath)).digest('hex');
      const macDir = path.dirname(bundlePath);
      fs.writeFileSync(path.join(macDir, 'OPEN-ON-MAC.txt'), openText);
      artifact = zipEntries(macDir, [path.basename(bundlePath), 'OPEN-ON-MAC.txt'], path.join(outRoot, 'OnTask-' + arch + '.zip'));
    }
    const size = fs.statSync(artifact).size;
    built.push({ platform, arch, path: artifact, sizeMB: Math.round(size / 1048576 * 10) / 10, codesign, openOnMac: openOnMacPath ? path.basename(openOnMacPath) : null, appAsarSha256 });
    console.log('[pack] built ' + artifact + ' (' + Math.round(size / 1048576 * 10) / 10 + ' MB)');
  }
  fs.writeFileSync(path.join(outRoot, 'build-info.json'), JSON.stringify({ when: new Date().toISOString(), electron: ELECTRON_VERSION, target, built }, null, 2));
  return built;
}

if (require.main === module) {
  const target = process.argv[2] || (process.platform === 'darwin' ? 'mac' : 'linux');
  build(target).catch((err) => { console.error('[pack] failed:', err); process.exit(1); });
}
module.exports = { build };
