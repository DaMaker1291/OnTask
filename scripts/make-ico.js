'use strict';
/*
 * Build assets/icon.ico from assets/icon.png, using only Node.
 * The icon is stored as a single PNG-compressed image inside the ICO container.
 * Windows Vista and later read PNG images in ICO files.
 *   node scripts/make-ico.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PNG = path.join(ROOT, 'assets', 'icon.png');
const ICO = path.join(ROOT, 'assets', 'icon.ico');

function build() {
  const png = fs.readFileSync(PNG);
  if (png.readUInt32BE(0) !== 0x89504e47) throw new Error('assets/icon.png is not a PNG file');
  const width = png.readUInt32BE(16);
  const height = png.readUInt32BE(20);
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type 1 = icon
  header.writeUInt16LE(1, 4); // one image
  const entry = Buffer.alloc(16);
  entry[0] = width >= 256 ? 0 : width;   // 0 means 256
  entry[1] = height >= 256 ? 0 : height;
  entry[2] = 0; // palette
  entry[3] = 0; // reserved
  entry.writeUInt16LE(1, 4);  // colour planes
  entry.writeUInt16LE(32, 6); // bits per pixel
  entry.writeUInt32LE(png.length, 8); // image size
  entry.writeUInt32LE(header.length + entry.length, 12); // image offset
  fs.writeFileSync(ICO, Buffer.concat([header, entry, png]));
  console.log('[ico] wrote ' + ICO + ' (' + width + 'x' + height + ', ' + fs.statSync(ICO).size + ' bytes)');
}

if (require.main === module) build();
module.exports = { build };
