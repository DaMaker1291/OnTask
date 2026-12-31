'use strict';
/*
 * Round 51: guard against one-line `new require(...).Class()` calls.
 * JavaScript reads `new require('./win-adapter').WindowsAdapter()` as
 * `(new require('./win-adapter')).WindowsAdapter()`, so it calls the class
 * without new. Round 50 shipped that bug in the Windows adapter path.
 * This test scans the code that goes into the packaged app and checks the
 * Windows adapter is built in two steps.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..', '..');
const BAD_NEW_REQUIRE = /\bnew\s+require\s*\(/;

function stripComments(text) {
  return text
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .split(/\r?\n/)
    .map(function (line) { return line.replace(/(^|[^:])\/\/.*$/, '$1'); })
    .join('\n');
}

function jsFiles(dir, out) {
  out = out || [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === 'vendor') continue;
      jsFiles(full, out);
    } else if (entry.isFile() && /\.(?:js|cjs|mjs)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

test('Round 51: the guard catches the old Round 50 one-line WindowsAdapter call', () => {
  const oldLine = "if (IS_WIN) return new require('./win-adapter').WindowsAdapter();";
  assert.equal(BAD_NEW_REQUIRE.test(oldLine), true, 'the guard must fail on the Round 50 line');
});

test('Round 51: no app source uses new require(...) to call a class', () => {
  const roots = [path.join(ROOT, 'src'), path.join(ROOT, 'scripts')];
  const hits = [];
  for (const root of roots) {
    for (const file of jsFiles(root)) {
      const text = stripComments(fs.readFileSync(file, 'utf8'));
      const lines = text.split(/\r?\n/);
      lines.forEach(function (line, i) {
        if (BAD_NEW_REQUIRE.test(line)) {
          hits.push(path.relative(ROOT, file) + ':' + (i + 1) + ': ' + line.trim());
        }
      });
    }
  }
  assert.deepEqual(hits, [], 'Found unsafe one-line new require(...) calls:\n' + hits.join('\n'));
});

test('Round 51: main builds WindowsAdapter in two steps', () => {
  const main = stripComments(fs.readFileSync(path.join(ROOT, 'src', 'main', 'main.js'), 'utf8'));
  assert.doesNotMatch(main, BAD_NEW_REQUIRE, 'main.js must not use new require(...)');
  assert.match(main, /const\s*\{\s*WindowsAdapter\s*\}\s*=\s*require\('\.\/win-adapter'\);/);
  assert.match(main, /return\s+new\s+WindowsAdapter\s*\(\s*\)\s*;/);
});

test('Round 51: WindowsAdapter is a class that can be constructed with new', () => {
  const mod = require('../../src/main/win-adapter');
  assert.equal(typeof mod.WindowsAdapter, 'function');
  const adapter = new mod.WindowsAdapter({ selfPid: 1, run: async function () { return ''; } });
  assert.equal(adapter.platform, 'win32');
  assert.equal(typeof adapter.getFrontmostApp, 'function');
});
