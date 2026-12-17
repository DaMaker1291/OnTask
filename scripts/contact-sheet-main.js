'use strict';
/* Electron entry used by scripts/screenshots.js to print docs/contact-sheet.html to PDF. */
const { app, BrowserWindow } = require('electron');
const path = require('path'); const fs = require('fs');
const ROOT = path.resolve(__dirname, '..');
app.disableHardwareAcceleration();
app.whenReady().then(async () => {
  const win = new BrowserWindow({ show: false, width: 1100, height: 1400, webPreferences: { sandbox: false } });
  await win.loadFile(path.join(ROOT, 'docs', 'contact-sheet.html'));
  await new Promise(r => setTimeout(r, 900));
  const pdf = await win.webContents.printToPDF({ printBackground: true, preferCSSPageSize: true, margins: { marginType: 'none' } });
  fs.writeFileSync(path.join(ROOT, 'docs', 'OnTask-screenshots.pdf'), pdf);
  app.quit();
}).catch(e => { console.error(e); app.exit(1); });
