'use strict';
/*
 * Per-user force-quit guard. It is installed only while a focus session runs.
 * A LaunchAgent is kept alive by the session marker file. A small shell script
 * reopens OnTask if its main process is missing. No admin rights are used.
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const LABEL = 'app.ontask.guard';

function xmlEscape(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function shQuote(s) { return "'" + String(s).replace(/'/g, "'\\''") + "'"; }

function pathsFor(homeDir, dataDir, uid) {
  const home = homeDir || process.env.HOME || '/tmp';
  const data = dataDir || path.join(home, 'Library', 'Application Support', 'OnTask');
  // These are macOS paths, so join them with POSIX rules on every system. That keeps the
  // same strings in tests that run on Windows or Linux.
  return {
    label: LABEL,
    dataDir: data,
    markerPath: path.posix.join(data, 'session-guard.json'),
    scriptPath: path.posix.join(data, 'guard.sh'),
    logPath: path.posix.join(data, 'guard.log'),
    plistPath: path.posix.join(home, 'Library', 'LaunchAgents', LABEL + '.plist'),
    uid: uid == null ? (typeof process.getuid === 'function' ? process.getuid() : 501) : uid
  };
}

function buildGuardScript(opts) {
  const p = shQuote(opts.markerPath);
  const app = shQuote(opts.appBundlePath);
  const log = shQuote(opts.logPath || '/dev/null');
  return [
    '#!/bin/sh',
    '# OnTask focus guard. It lives only while the session marker exists.',
    'MARKER=' + p,
    'APP=' + app,
    'LOG=' + log,
    'WAIT=1',
    'RUN=0',
    'while [ -f "$MARKER" ]; do',
    '  if /usr/bin/pgrep -x OnTask >/dev/null 2>&1; then',
    '    RUN=$((RUN + 1))',
    '    if [ "$RUN" -ge 30 ]; then WAIT=1; fi',
    '  else',
    '    echo "$(date "+%Y-%m-%d %H:%M:%S") reopening OnTask (wait $WAIT s)" >> "$LOG" 2>/dev/null',
    '    /usr/bin/open -na "$APP" >> "$LOG" 2>&1',
    '    RUN=0',
    '    /bin/sleep "$WAIT"',
    '    if [ "$WAIT" -lt 15 ]; then WAIT=$((WAIT * 2)); fi',
    '  fi',
    '  /bin/sleep 1',
    'done',
    'exit 0',
    ''
  ].join('\n');
}

function buildPlist(opts) {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">',
    '<plist version="1.0">',
    '<dict>',
    '  <key>Label</key>',
    '  <string>' + xmlEscape(opts.label) + '</string>',
    '  <key>ProgramArguments</key>',
    '  <array>',
    '    <string>/bin/sh</string>',
    '    <string>' + xmlEscape(opts.scriptPath) + '</string>',
    '  </array>',
    '  <key>RunAtLoad</key>',
    '  <true/>',
    '  <key>KeepAlive</key>',
    '  <dict>',
    '    <key>PathState</key>',
    '    <dict>',
    '      <key>' + xmlEscape(opts.markerPath) + '</key>',
    '      <true/>',
    '    </dict>',
    '  </dict>',
    '  <key>ProcessType</key>',
    '  <string>Background</string>',
    '  <key>StandardOutPath</key>',
    '  <string>' + xmlEscape(opts.logPath) + '</string>',
    '  <key>StandardErrorPath</key>',
    '  <string>' + xmlEscape(opts.logPath) + '</string>',
    '</dict>',
    '</plist>',
    ''
  ].join('\n');
}

function installGuard(opts) {
  if (process.platform !== 'darwin' || !opts || !opts.appBundlePath) return { ok: false, skipped: true };
  const p = pathsFor(opts.homeDir, opts.dataDir, opts.uid);
  try {
    fs.mkdirSync(p.dataDir, { recursive: true });
    fs.mkdirSync(path.dirname(p.plistPath), { recursive: true });
    fs.writeFileSync(p.markerPath, JSON.stringify({ startedAt: Date.now(), session: opts.sessionId || null }) + '\n');
    fs.writeFileSync(p.scriptPath, buildGuardScript({ markerPath: p.markerPath, appBundlePath: opts.appBundlePath, logPath: p.logPath }), { mode: 0o700 });
    fs.chmodSync(p.scriptPath, 0o700);
    const plist = buildPlist({ label: p.label, scriptPath: p.scriptPath, markerPath: p.markerPath, logPath: p.logPath });
    fs.writeFileSync(p.plistPath, plist);
    const domain = 'gui/' + p.uid;
    try { execFileSync('/bin/launchctl', ['bootout', domain + '/' + p.label], { timeout: 4000, stdio: 'ignore' }); } catch (e) {}
    execFileSync('/bin/launchctl', ['bootstrap', domain, p.plistPath], { timeout: 5000, stdio: 'ignore' });
    return { ok: true, paths: p };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}

function removeGuard(opts) {
  if (process.platform !== 'darwin') return { ok: true, skipped: true };
  const p = pathsFor(opts && opts.homeDir, opts && opts.dataDir, opts && opts.uid);
  // Remove the marker first so the script exits its loop, then unload the agent and clean every file.
  try { fs.unlinkSync(p.markerPath); } catch (e) {}
  const domain = 'gui/' + p.uid;
  try { execFileSync('/bin/launchctl', ['bootout', domain + '/' + p.label], { timeout: 4000, stdio: 'ignore' }); } catch (e) {}
  try { fs.unlinkSync(p.plistPath); } catch (e) {}
  try { fs.unlinkSync(p.scriptPath); } catch (e) {}
  try { fs.unlinkSync(p.logPath); } catch (e) {}
  return { ok: true };
}

// Called when the app is removed or reset. Removes a stale agent even if no session is running.
function uninstallGuard(opts) {
  return removeGuard(opts);
}

function guardInstalled(opts) {
  const p = pathsFor(opts && opts.homeDir, opts && opts.dataDir, opts && opts.uid);
  try { return fs.existsSync(p.markerPath) || fs.existsSync(p.plistPath); } catch (e) { return false; }
}

module.exports = { LABEL, pathsFor, buildGuardScript, buildPlist, installGuard, removeGuard, uninstallGuard, guardInstalled };
