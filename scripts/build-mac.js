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
  fs.writeFileSync(path.join(dir, 'SHA256SUMS.txt'), lines.join('\n') + '\n');
  console.log('[build:mac] checksums written to out/mac/SHA256SUMS.txt');
  console.log(lines.join('\n'));
})().catch(e => { console.error(e); process.exit(1); });
