'use strict';
/*
 * Windows adapter. It uses only normal user-level tools:
 * - Windows PowerShell (bundled with Windows) to read the foreground window
 * - the same PowerShell probe to list processes that own a visible window
 * - process.kill on a process owned by the same user to close another app
 * - Start-Process (ShellExecute) to open a study app that is installed
 * It needs no admin rights, no keystroke hooks and no screen recording.
 */
const { execFile } = require('child_process');
const path = require('path');

const POWERSHELL = process.env.ONTASK_POWERSHELL || 'powershell.exe';
const PROBE = path.join(__dirname, 'win-probe.ps1');

function run(file, args, timeout) {
  return new Promise((resolve, reject) => {
    execFile(file, args, { timeout: timeout || 4000, maxBuffer: 4 * 1024 * 1024, windowsHide: true }, (err, stdout, stderr) => {
      if (err) reject(Object.assign(err, { stdout: String(stdout || ''), stderr: String(stderr || '') }));
      else resolve(String(stdout || ''));
    });
  });
}

// The desktop bundle id from PROTECTED_BUNDLE_IDS in src/core/engine.js. Windows system windows use it
// so the service treats them as protected and never closes them.
const PROTECTED_WIN_BUNDLE = 'com.apple.finder';

// Windows process name (no .exe, any case) -> OnTask catalog bundle id and clean name.
// The bundle ids match the catalog in src/core/engine.js so allowed and blocked app settings work on both systems.
const WIN_EXE_TABLE = {
  // Browsers and social apps
  chrome: { bundleId: 'com.google.Chrome', name: 'Google Chrome' },
  msedge: { bundleId: 'com.microsoft.edgemac', name: 'Microsoft Edge' },
  firefox: { bundleId: 'org.mozilla.firefox', name: 'Firefox' },
  brave: { bundleId: 'com.brave.Browser', name: 'Brave' },
  opera: { bundleId: 'com.operasoftware.Opera', name: 'Opera' },
  arc: { bundleId: 'company.thebrowser.Browser', name: 'Arc' },
  discord: { bundleId: 'com.hnc.Discord', name: 'Discord' },
  slack: { bundleId: 'com.tinyspeck.slackmacgap', name: 'Slack' },
  whatsapp: { bundleId: 'net.whatsapp.WhatsApp', name: 'WhatsApp' },
  telegram: { bundleId: 'ru.keepcoder.Telegram', name: 'Telegram' },
  signal: { bundleId: 'org.whispersystems.signal-desktop', name: 'Signal' },
  spotify: { bundleId: 'com.spotify.client', name: 'Spotify' },
  itunes: { bundleId: 'com.apple.Music', name: 'Music' },
  applemusic: { bundleId: 'com.apple.Music', name: 'Music' },
  steam: { bundleId: 'com.valvesoftware.steam', name: 'Steam' },
  robloxplayerbeta: { bundleId: 'com.roblox.RobloxPlayer', name: 'Roblox' },
  robloxplayerlauncher: { bundleId: 'com.roblox.RobloxPlayer', name: 'Roblox' },
  robloxstudio: { bundleId: 'com.roblox.RobloxPlayer', name: 'Roblox' },
  minecraft: { bundleId: 'com.mojang.minecraftlauncher', name: 'Minecraft' },
  'minecraft.windows': { bundleId: 'com.mojang.minecraftlauncher', name: 'Minecraft' },
  epicgameslauncher: { bundleId: 'com.epicgames.EpicGamesLauncher', name: 'Epic Games' },
  netflix: { bundleId: 'com.netflix.Netflix', name: 'Netflix' },
  primevideo: { bundleId: 'com.amazon.primeservices', name: 'Prime Video' },
  twitch: { bundleId: 'tv.twitch.desktop', name: 'Twitch' },
  // Study apps
  calculatorapp: { bundleId: 'com.apple.calculator', name: 'Calculator' },
  calculator: { bundleId: 'com.apple.calculator', name: 'Calculator' },
  notepad: { bundleId: 'com.apple.TextEdit', name: 'Notepad' },
  winword: { bundleId: 'com.microsoft.Word', name: 'Microsoft Word' },
  powerpnt: { bundleId: 'com.microsoft.Powerpoint', name: 'Microsoft PowerPoint' },
  excel: { bundleId: 'com.microsoft.Excel', name: 'Microsoft Excel' },
  // Allowed during a lesson lock
  freebuff: { bundleId: 'com.freebuff.app', name: 'Freebuff' },
  ontask: { bundleId: 'com.ontask.app', name: 'OnTask' },
  // Windows shell and system windows. They carry the catalog's protected desktop bundle id,
  // so OnTask never closes them and never fights the desktop.
  explorer: { bundleId: PROTECTED_WIN_BUNDLE, name: 'Windows Explorer' },
  shellexperiencehost: { bundleId: PROTECTED_WIN_BUNDLE, name: 'Windows Shell' },
  startmenuexperiencehost: { bundleId: PROTECTED_WIN_BUNDLE, name: 'Windows Start' },
  searchhost: { bundleId: PROTECTED_WIN_BUNDLE, name: 'Windows Search' },
  searchapp: { bundleId: PROTECTED_WIN_BUNDLE, name: 'Windows Search' },
  lockapp: { bundleId: PROTECTED_WIN_BUNDLE, name: 'Windows Lock Screen' },
  textinputhost: { bundleId: PROTECTED_WIN_BUNDLE, name: 'Windows Input' },
  applicationframehost: { bundleId: PROTECTED_WIN_BUNDLE, name: 'Windows Shell' },
  systemsettings: { bundleId: PROTECTED_WIN_BUNDLE, name: 'Windows Settings' },
  taskmgr: { bundleId: PROTECTED_WIN_BUNDLE, name: 'Task Manager' }
};

const WIN_SYSTEM_EXES = ['explorer', 'shellexperiencehost', 'startmenuexperiencehost', 'searchhost', 'searchapp', 'lockapp', 'textinputhost', 'applicationframehost', 'systemsettings', 'taskmgr'];

function normalizeExe(exe) {
  return String(exe || '').trim().replace(/\.exe$/i, '').toLowerCase();
}

function cleanTitleCase(exe) {
  const s = String(exe || '').trim().replace(/\.exe$/i, '');
  if (!s) return 'Another app';
  return s.charAt(0).toUpperCase() + s.slice(1);
}

// Map a Windows process name to { bundleId, name, exe }.
function mapExeToApp(exe) {
  const key = normalizeExe(exe);
  const hit = WIN_EXE_TABLE[key];
  if (hit) return { bundleId: hit.bundleId, name: hit.name, exe: key };
  return { bundleId: key ? 'com.ontask.win.' + key : '', name: cleanTitleCase(exe), exe: key };
}

function isSystemExe(exe) {
  return WIN_SYSTEM_EXES.includes(normalizeExe(exe));
}

// Parse the JSON printed by win-probe.ps1. PowerShell prints [] or one object for lists.
function parseProbeJson(text) {
  const src = String(text || '').trim();
  if (!src) return null;
  try { return JSON.parse(src); } catch (e) { return null; }
}

function parseProbeList(text) {
  const data = parseProbeJson(text);
  if (!data) return [];
  return Array.isArray(data) ? data : [data];
}

function probeToApp(row, selfPid) {
  if (!row) return null;
  const pid = Number.isFinite(Number(row.pid)) ? Number(row.pid) : null;
  const mapped = mapExeToApp(row.exe);
  if (!mapped.exe && pid == null) return null;
  const self = pid != null && pid === selfPid;
  return { name: mapped.name, bundleId: mapped.bundleId, pid: pid, helper: false, exe: mapped.exe, title: String(row.title || ''), self: self };
}

// Study apps OnTask can start on Windows. Dictionary and Preview have no Windows version.
const WIN_OPEN_TARGETS = {
  'com.apple.calculator': 'calc',
  'com.apple.TextEdit': 'notepad',
  'com.microsoft.Word': 'winword',
  'com.microsoft.Powerpoint': 'powerpnt',
  'com.microsoft.Excel': 'excel'
};

class WindowsAdapter {
  constructor(opts) {
    this.platform = 'win32';
    this.log = [];
    this.selfPid = (opts && opts.selfPid) || process.pid;
    this.run = (opts && opts.run) || run;
  }

  async _probe(mode) {
    const out = await this.run(POWERSHELL, ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-File', PROBE, '-Mode', mode], 4000);
    return out;
  }

  async getFrontmostApp() {
    try {
      const rows = parseProbeList(await this._probe('front'));
      return probeToApp(rows[0], this.selfPid);
    } catch (e) {
      // If the probe fails, the service treats the front as OnTask and does not punish the student.
      return null;
    }
  }

  terminateApp(pid, bundleId, name) {
    const target = Number(pid);
    if (!Number.isInteger(target) || target <= 4 || target === this.selfPid) return false;
    if (bundleId === 'com.ontask.app' || /^ontask$/i.test(String(name || ''))) return false;
    try {
      process.kill(target);
      this.log.push({ action: 'terminate', pid: target, at: Date.now() });
      return true;
    } catch (e) { return false; }
  }

  // Lesson Lock sweep: list processes that own a visible window so the service can close every app except OnTask and Freebuff.
  async listRunningApps() {
    try {
      const rows = parseProbeList(await this._probe('list'));
      const out = [];
      const seen = {};
      rows.forEach((row) => {
        const app = probeToApp(row, this.selfPid);
        if (!app || app.pid == null) return;
        if (seen[app.pid]) return;
        seen[app.pid] = true;
        out.push({ name: app.name, bundleId: app.bundleId, pid: app.pid, helper: false, type: 'foreground', self: app.self });
      });
      return out;
    } catch (e) { return []; }
  }

  async openApp(bundleId) {
    const exe = WIN_OPEN_TARGETS[String(bundleId || '')];
    if (!exe) return { ok: false, error: 'That app has no Windows version in this list. Use Calculator, Notepad, Word, PowerPoint or Excel.' };
    try {
      await this.run(POWERSHELL, ['-NoProfile', '-NonInteractive', '-Command', "Start-Process '" + exe + "'"], 4000);
      this.log.push({ action: 'open', bundleId: bundleId, at: Date.now() });
      return { ok: true };
    } catch (e) {
      return { ok: false, error: 'That app could not be opened. Check that it is installed.' };
    }
  }
}

module.exports = { WindowsAdapter, WIN_EXE_TABLE, PROTECTED_WIN_BUNDLE, WIN_SYSTEM_EXES, WIN_OPEN_TARGETS, mapExeToApp, normalizeExe, isSystemExe, parseProbeJson, parseProbeList, probeToApp, cleanTitleCase };
