'use strict';
/*
 * Package OnTask with @electron/packager.
 *   node scripts/pack.js linux
 *   node scripts/pack.js mac      (unsigned arm64 + x64 zips, built on any OS)
 */
const path = require('path');
const fs = require('fs');
const { execFileSync } = require('child_process');
const { packager } = require('@electron/packager');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'out');
const ELECTRON_VERSION = require(path.join(ROOT, 'node_modules', 'electron', 'package.json')).version;

const IGNORE = [
  /^\/out($|\/)/, /^\/tests($|\/)/, /^\/scripts($|\/)/, /^\/docs($|\/)/, /^\/\.tools($|\/)/, /^\/\.git($|\/)/,
  /^\/node_modules($|\/)/, /^\/files($|\/)/, /^\/README\.md$/, /^\/package-lock\.json$/, /^\/\.gitignore$/
];

function zipDir(srcDir, zipPath) {
  fs.rmSync(zipPath, { force: true });
  execFileSync('zip', ['-qry', zipPath, path.basename(srcDir)], { cwd: path.dirname(srcDir), stdio: 'inherit' });
  return zipPath;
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
    if (platform === 'darwin') {
      artifact = zipDir(appPath, path.join(outRoot, 'OnTask-' + arch + '.zip'));
    }
    const size = fs.statSync(artifact).size;
    built.push({ platform, arch, path: artifact, sizeMB: Math.round(size / 1048576 * 10) / 10 });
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
