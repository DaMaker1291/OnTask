'use strict';
/*
 * macOS adapter. It uses only normal user-level tools:
 * - lsappinfo / ps to read the front app
 * - kill signals to close another app owned by the same user
 * - open -b to open a study app
 * It does not use Accessibility, Screen Recording, Apple Events or admin rights.
 */
const { execFile } = require('child_process');
const path = require('path');

const LSAPPINFO = '/usr/bin/lsappinfo';
const OPEN = '/usr/bin/open';
const PS = '/bin/ps';

function run(file, args, timeout) {
  return new Promise((resolve, reject) => {
    execFile(file, args, { timeout: timeout || 1500, maxBuffer: 1024 * 1024 }, (err, stdout, stderr) => {
      if (err) reject(Object.assign(err, { stdout: String(stdout || ''), stderr: String(stderr || '') }));
      else resolve(String(stdout || ''));
    });
  });
}

function parseLsappinfo(text, asn) {
  const out = String(text || '');
  const block = out.indexOf(asn) >= 0 ? out.slice(out.indexOf(asn)) : out;
  const name = /"name"\s*=\s*"([^"]*)"/.exec(block) || /"name"\s*=\s*"([^"]*)"/.exec(out);
  const bundle = /"bundleID"\s*=\s*"([^"]*)"/.exec(block) || /"bundleID"\s*=\s*"([^"]*)"/.exec(out);
  const pid = /"pid"\s*=\s*(\d+)/.exec(block) || /"pid"\s*=\s*(\d+)/.exec(out);
  return {
    name: name ? name[1] : '',
    bundleId: bundle ? bundle[1] : '',
    pid: pid ? Number(pid[1]) : null
  };
}

class MacAdapter {
  constructor() {
    this.platform = 'darwin';
    this.log = [];
    this._currentPid = process.pid;
  }

  async getFrontmostApp() {
    try {
      const front = (await run(LSAPPINFO, ['front'])).trim().split(/\s+/)[0];
      if (!front) return null;
      let info = parseLsappinfo(await run(LSAPPINFO, ['info', '-all', front]), front);
      // Some macOS versions need the keys asked for one at a time.
      if (!info.name) { try { info.name = (await run(LSAPPINFO, ['info', '-only', 'name', front])).trim().replace(/^"|"$/g, ''); } catch (e) {} }
      if (!info.bundleId) { try { info.bundleId = (await run(LSAPPINFO, ['info', '-only', 'bundleID', front])).trim().replace(/^"|"$/g, ''); } catch (e) {} }
      if (!info.pid) { try { info.pid = Number((await run(LSAPPINFO, ['info', '-only', 'pid', front])).trim()); } catch (e) {} }
      if (!info.name && !info.bundleId) {
        // Fallback that needs no extra permission on most Macs.
        try {
          const psOut = await run(PS, ['-axo', 'pid=,comm=']);
          const pidLine = /"pid"\s*=\s*(\d+)/.exec(await run(LSAPPINFO, ['info', '-all', front], 1000));
          if (pidLine) { info.pid = Number(pidLine[1]); info.name = path.basename(psOut.split('\n').find(l => l.trim().startsWith(info.pid + ' ')) || ''); }
        } catch (e) {}
      }
      if (info.pid == null && !info.name) return null;
      return { name: info.name || 'Another app', bundleId: info.bundleId || '', pid: info.pid || null, self: info.pid === this._currentPid };
    } catch (e) {
      // If front-app detection fails, the service treats the front as OnTask and does not punish the student.
      return null;
    }
  }

  terminateApp(pid) {
    if (!Number.isInteger(pid) || pid <= 1 || pid === process.pid) return false;
    try {
      process.kill(pid, 'SIGTERM');
      this.log.push({ action: 'terminate', pid: pid, at: Date.now() });
      const timer = setTimeout(() => {
        try { process.kill(pid, 0); process.kill(pid, 'SIGKILL'); } catch (e) { /* already gone */ }
      }, 1200);
      if (timer.unref) timer.unref();
      return true;
    } catch (e) { return false; }
  }

  async openApp(bundleId) {
    try {
      await run(OPEN, ['-b', String(bundleId)], 3000);
      this.log.push({ action: 'open', bundleId: bundleId, at: Date.now() });
      return { ok: true };
    } catch (e) { return { ok: false, error: 'That app could not be opened. Check that it is installed.' }; }
  }
}

class NullAdapter {
  constructor() { this.platform = process.platform; this.log = []; }
  async getFrontmostApp() { return null; }
  terminateApp() { return false; }
  async openApp() { return { ok: false, error: 'Opening apps is only available in the macOS app.' }; }
}

class TestAdapter {
  constructor() {
    this.platform = 'test';
    this.log = [];
    this.front = { name: 'OnTask', bundleId: '', pid: process.pid, self: true };
    this.autoPid = 90000;
  }
  setFront(app) {
    if (!app || app.self || !app.name || app.name === 'OnTask') {
      this.front = { name: 'OnTask', bundleId: '', pid: process.pid, self: true };
      return this.front;
    }
    this.front = {
      name: String(app.name),
      bundleId: String(app.bundleId || ''),
      pid: Number.isFinite(Number(app.pid)) ? Number(app.pid) : ++this.autoPid,
      self: false
    };
    return this.front;
  }
  async getFrontmostApp() { return Object.assign({}, this.front); }
  terminateApp(pid) {
    this.log.push({ action: 'terminate', pid: pid, name: this.front.name, at: Date.now() });
    // A closed app no longer sits in front. OnTask comes back.
    this.setFront(null);
    return true;
  }
  focusOnTask() {
    this.log.push({ action: 'focus', at: Date.now() });
    this.setFront(null);
  }
  async openApp(bundleId) {
    const allowed = /^(com\.apple\.(calculator|Dictionary|Notes|Preview|TextEdit|iWork\.(Pages|Keynote|Numbers)|freeform|iBooksX)|com\.microsoft\.(Word|Powerpoint|Excel))$/.test(String(bundleId));
    this.log.push({ action: 'open', bundleId: bundleId, at: Date.now() });
    if (!allowed) return { ok: false, error: 'That app is not in the test list of study apps.' };
    const name = String(bundleId).split('.').pop();
    this.setFront({ name: name, bundleId: bundleId });
    return { ok: true };
  }
}

module.exports = { MacAdapter, NullAdapter, TestAdapter, parseLsappinfo, run };
