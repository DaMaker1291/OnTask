'use strict';
/* Round 43: past-paper scheme symbols keep their text and use a symbol fallback font. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const Mode = require('../../src/core/past-paper-mode');
const ROOT = path.resolve(__dirname, '..', '..');

test('Round 43: the reaction arrow and common scheme symbols stay in the rendered band string', () => {
  const scheme = [
    '1(a) Sulfur burns in oxygen.',
    'S + O2 → SO2',
    '(1) correct equation with the arrow',
    'N2 + 3H2 ⇌ 2NH3',
    '(1) reversible arrow',
    'Work: 2 × 3 = 6; 6 ÷ 2 = 3',
    'Area = 4 cm²; volume = 8 cm³; 2⁻² = 1/4',
    'H₂O, CO₂ and NH₃',
    '±0.5 °C, ≈ 25 °C, ≤ 30 °C, ≥ 20 °C, ΔH < 0'
  ].join('\n');
  const band = Mode.extractMarkSchemeFromPages([scheme], '1');
  assert.equal(band.found, true);
  assert.equal(band.text, scheme, 'the official scheme text is unchanged');
  assert.match(band.text, /S \+ O2 → SO2/);
  for (const symbol of ['→', '⇌', '×', '÷', '²', '³', '₂', '₃', '⁻', '±', '°', '≈', '≤', '≥', 'Δ']) {
    assert.ok(band.text.includes(symbol), 'the band keeps ' + symbol);
  }
});

test('Round 43: the past-paper scheme font stack includes symbol fallback fonts', () => {
  const css = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'styles.css'), 'utf8');
  const rule = css.match(/\.pp-scheme-pre\s*\{[^}]*\}/);
  assert.ok(rule, '.pp-scheme-pre rule exists');
  assert.match(rule[0], /'Apple Symbols'/);
  assert.match(rule[0], /'Arial Unicode MS'/);
  assert.match(rule[0], /'Segoe UI Symbol'/);
  assert.match(rule[0], /'Cambria Math'/);
  assert.match(rule[0], /'DejaVu Sans'/);
  assert.match(rule[0], /sans-serif/);
  assert.match(rule[0], /font-family:/);
});
