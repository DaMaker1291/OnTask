'use strict';
/* Build unsigned macOS zips (arm64 + x64) and a SHA-256 checksum file. */
const path = require('path'); const fs = require('fs'); const crypto = require('crypto');
const { build } = require('./pack');
(async () => {
  const built = await build('mac');
  const dir = path.join(__dirname, '..', 'out', 'mac');
  const lines = built.map(b => {
    const hash = crypto.createHash('sha256').update(fs.readFileSync(b.path)).digest('hex');
    return hash + '  ' + path.basename(b.path);
  });
  const asarLines = built.filter(b => b.appAsarSha256).map(b => b.appAsarSha256 + '  app.asar (' + b.arch + ' build, inside ' + path.basename(b.path) + ')');
  const all = lines.concat(asarLines);
  fs.writeFileSync(path.join(dir, 'SHA256SUMS.txt'), all.join('\n') + '\n');
  fs.writeFileSync(path.join(dir, 'asar-sha256.json'), JSON.stringify(built.map(b => ({ arch: b.arch, zip: path.basename(b.path), appAsarSha256: b.appAsarSha256, codesign: b.codesign, openOnMac: b.openOnMac })), null, 2));
  console.log('[build:mac] checksums written to out/mac/SHA256SUMS.txt');
  console.log(all.join('\n'));
})().catch(e => { console.error(e); process.exit(1); });
