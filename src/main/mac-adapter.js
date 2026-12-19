'use strict';
/*
 * macOS adapter. It uses only normal user-level tools:
 * - lsappinfo / ps to read the front app
 * - kill signals to close another app owned by the same user
 * - open -b to open a study app
 * It does not use Accessibility, Screen Recording, Apple Events or admin rights.
 */
const { execFile, execFileSync } = require('child_process');
const path = require('path');
const Engine = require('../core/engine');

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

// `lsappinfo info -only name` and `-all` print key=value pairs, for example
//   "LSDisplayName"="Preview"
//   "CFBundleIdentifier"="com.apple.Preview"
//   "pid"=1234
// Read every quoted key=value pair instead of assuming a bare value or a fixed key name.
function parseLsFields(text) {
  const out = {};
  const src = String(text || '');
  const re = /"([^"]+)"\s*=\s*"([^"]*)"/g;
  let m;
  while ((m = re.exec(src))) if (!(m[1] in out)) out[m[1]] = m[2];
  return out;
}
function lsField(fields, keys) {
  for (const key of keys) if (fields[key]) return fields[key];
  return '';
}
function parseLsName(text) {
  const f = parseLsFields(text);
  return lsField(f, ['LSDisplayName', 'CFBundleName', 'name', 'kLSDisplayName']);
}
function parseLsBundleId(text) {
  const f = parseLsFields(text);
  return lsField(f, ['CFBundleIdentifier', 'bundleID', 'kLSBundleIdentifier']);
}
function parseLsappinfo(text, asn) {
  const out = String(text || '');
  const block = out.indexOf(asn) >= 0 ? out.slice(out.indexOf(asn)) : out;
  const pidM = /"pid"\s*=\s*(\d+)/.exec(block) || /"pid"\s*=\s*(\d+)/.exec(out);
  return {
    name: parseLsName(block) || parseLsName(out),
    bundleId: parseLsBundleId(block) || parseLsBundleId(out),
    pid: pidM ? Number(pidM[1]) : null
  };
}

// A helper process (for example "Google Chrome Helper (Renderer)") belongs to its parent app.
// Killing only the helper lets the parent reopen it, so map the helper back to the parent bundle.
function parentAppFor(bundleId, name) {
  const id = String(bundleId || '');
  const nm = String(name || '').toLowerCase();
  const catalog = Engine.CATALOG || [];
  for (const app of catalog) {
    if (id === app.bundleId) return { bundleId: app.bundleId, name: app.name, helper: false };
  }
  for (const app of catalog) {
    if (id && id.toLowerCase().startsWith(app.bundleId.toLowerCase() + '.')) return { bundleId: app.bundleId, name: app.name, helper: true };
  }
  for (const app of catalog) {
    const an = app.name.toLowerCase();
    if (nm && (nm === an + ' helper' || nm.startsWith(an + ' helper ') || nm.startsWith(an + ' helper('))) return { bundleId: app.bundleId, name: app.name, helper: true };
  }
  return { bundleId: id, name: name || 'Another app', helper: false };
}

function parsePidFromLsappinfo(text) {
  const m = /"pid"\s*=\s*(\d+)/.exec(String(text || ''));
  return m ? Number(m[1]) : null;
}

// Parse `lsappinfo list` into foreground apps. Only regular Foreground apps are returned;
// UI elements, system agents and background processes are never included.
function parseLsappinfoList(text) {
  const src = String(text || '');
  const out = [];
  const blocks = src.split(/\n(?=\s*\d+\)\s+")/);
  blocks.forEach((block) => {
    const head = /^\s*\d+\)\s+"([^"]*)"\s+ASN:([^\s:]+)/m.exec(block);
    if (!head) return;
    const pidM = /\bpid\s*=\s*(\d+)/.exec(block);
    if (!pidM) return;
    const typeM = /\btype\s*=\s*"([^"]*)"/.exec(block);
    const type = typeM ? typeM[1] : '';
    const bidM = /\b(?:CFBundleIdentifier|bundleID)\s*=\s*"([^"]*)"/.exec(block);
    const name = head[1] || '';
    if (!/^foreground$/i.test(type)) return;
    const bundleId = bidM ? bidM[1] : '';
    const parent = parentAppFor(bundleId, name);
    const pid = Number(pidM[1]);
    out.push({ name: parent.helper ? parent.name : (name || parent.name), bundleId: parent.bundleId || bundleId, pid: pid, helper: parent.helper, type: type, self: pid === process.pid });
  });
  return out;
}

class MacAdapter {
  constructor() {
    this.platform = 'darwin';
    this.log = [];
    this._currentPid = process.pid;
  }

  async _parentPidFor(bundleId, name) {
    if (!bundleId) return null;
    try {
      const found = (await run(LSAPPINFO, ['find', 'bundleID=' + bundleId], 1200)).trim().split(/\s+/)[0];
      if (found) {
        const pid = parsePidFromLsappinfo(await run(LSAPPINFO, ['info', '-only', 'pid', found], 1200));
        if (pid) return pid;
      }
    } catch (e) {}
    try {
      const out = await run('/usr/bin/pgrep', ['-x', String(name || '').slice(0, 60)], 1000);
      const pid = Number(String(out || '').trim().split(/\s+/)[0]);
      if (Number.isInteger(pid) && pid > 1) return pid;
    } catch (e) {}
    return null;
  }

  async getFrontmostApp() {
    try {
      const front = (await run(LSAPPINFO, ['front'])).trim().split(/\s+/)[0];
      if (!front) return null;
      let info = parseLsappinfo(await run(LSAPPINFO, ['info', '-all', front]), front);
      // Some macOS versions need the keys asked for one at a time, and print them as
      // "LSDisplayName"="Preview" / "CFBundleIdentifier"="com.apple.Preview", not bare values.
      if (!info.name) { try { info.name = parseLsName(await run(LSAPPINFO, ['info', '-only', 'name', front])); } catch (e) {} }
      if (!info.bundleId) { try { info.bundleId = parseLsBundleId(await run(LSAPPINFO, ['info', '-only', 'bundleID', front])); } catch (e) {} }
      if (!info.pid) { try { info.pid = parsePidFromLsappinfo(await run(LSAPPINFO, ['info', '-only', 'pid', front])); } catch (e) {} }
      if (!info.name && !info.bundleId) {
        // Fallback that needs no extra permission on most Macs.
        try {
          const psOut = await run(PS, ['-axo', 'pid=,comm=']);
          const pidLine = /"pid"\s*=\s*(\d+)/.exec(await run(LSAPPINFO, ['info', '-all', front], 1000));
          if (pidLine) { info.pid = Number(pidLine[1]); info.name = path.basename(psOut.split('\n').find(l => l.trim().startsWith(info.pid + ' ')) || ''); }
        } catch (e) {}
      }
      if (info.pid == null && !info.name) return null;
      const parent = parentAppFor(info.bundleId, info.name);
      let pid = info.pid || null;
      if (parent.helper) {
        const parentPid = await this._parentPidFor(parent.bundleId, parent.name);
        if (parentPid) pid = parentPid;
      }
      return { name: parent.name || info.name || 'Another app', bundleId: parent.bundleId || info.bundleId || '', pid: pid, helper: parent.helper, helperPid: parent.helper ? info.pid : null, self: info.pid === this._currentPid };
    } catch (e) {
      // If front-app detection fails, the service treats the front as OnTask and does not punish the student.
      return null;
    }
  }

  terminateApp(pid, bundleId, name) {
    let target = pid;
    // If a helper slipped through, resolve the parent synchronously and close the parent instead.
    if (bundleId || name) {
      const parent = parentAppFor(bundleId, name);
      if (parent.helper && parent.name) {
        try {
          const out = execFileSync('/usr/bin/pgrep', ['-x', parent.name], { timeout: 1000, encoding: 'utf8' });
          const parentPid = Number(String(out || '').trim().split(/\s+/)[0]);
          if (Number.isInteger(parentPid) && parentPid > 1) target = parentPid;
        } catch (e) {}
      }
    }
    if (!Number.isInteger(target) || target <= 1 || target === process.pid) return false;
    try {
      process.kill(target, 'SIGTERM');
      this.log.push({ action: 'terminate', pid: target, at: Date.now() });
      const timer = setTimeout(() => {
        try { process.kill(target, 0); process.kill(target, 'SIGKILL'); } catch (e) { /* already gone */ }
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

  // Lesson Lock sweep: list regular foreground apps so the service can close every app except OnTask and Freebuff.
  async listRunningApps() {
    try {
      const out = await run(LSAPPINFO, ['list'], 1500);
      return parseLsappinfoList(out);
    } catch (e) { return []; }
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
    this.runningApps = [];
    this.listRunningApps = async () => { this.log.push({ action: 'list', at: Date.now() }); return this.runningApps.map((a) => Object.assign({}, a)); };
    this.listRunningApps._ontaskTest = true;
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
    const allowed = /^(com\.apple\.(calculator|Dictionary|Notes|Preview|TextEdit|iWork\.(Pages|Keynote|Numbers)|freeform|iBooksX)|com\.microsoft\.(Word|Powerpoint|Excel)|com\.freebuff\.app)$/.test(String(bundleId));
    this.log.push({ action: 'open', bundleId: bundleId, at: Date.now() });
    if (!allowed) return { ok: false, error: 'That app is not in the test list of study apps.' };
    const name = String(bundleId) === 'com.freebuff.app' ? 'Freebuff' : String(bundleId).split('.').pop();
    this.setFront({ name: name, bundleId: bundleId });
    return { ok: true };
  }
}

module.exports = { MacAdapter, NullAdapter, TestAdapter, parseLsappinfo, parseLsappinfoList, parseLsName, parseLsBundleId, parsePidFromLsappinfo, parentAppFor, run };
