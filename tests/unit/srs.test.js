'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const srs = require('../../src/core/srs');

const NOW = 1_800_000_000_000;

test('good moves one step along 1, 3, 7, 16, 35 days', () => {
  let stage = 0;
  const seen = [];
  for (let i = 0; i < 5; i++) {
    const r = srs.schedule({ stage }, 'good', NOW);
    seen.push(r.intervalDays);
    stage = r.stage;
  }
  assert.deepEqual(seen, [1, 3, 7, 16, 35]);
  assert.equal(stage, 4);
});

test('again returns in 10 minutes and drops one step', () => {
  const r = srs.schedule({ stage: 2 }, 'again', NOW);
  assert.equal(r.stage, 1);
  assert.equal(r.dueAt, NOW + 10 * 60 * 1000);
  assert.equal(srs.preview({ stage: 2 }, 'again'), '10 min');
});

test('hard keeps the stage and uses that spacing', () => {
  const r = srs.schedule({ stage: 2 }, 'hard', NOW);
  assert.equal(r.stage, 2);
  assert.equal(r.intervalDays, 7);
  assert.equal(r.dueAt, NOW + 7 * srs.DAY);
});

test('easy skips a step and caps at 35 days', () => {
  const r = srs.schedule({ stage: 0 }, 'easy', NOW);
  assert.equal(r.stage, 2);
  assert.equal(r.intervalDays, 3);
  const top = srs.schedule({ stage: 4 }, 'easy', NOW);
  assert.equal(top.stage, 4);
  assert.equal(top.intervalDays, 35);
});

test('unknown rating throws', () => {
  assert.throws(() => srs.schedule({ stage: 0 }, 'perfect', NOW), /Unknown rating/);
});

test('isDue treats missing due date as due now', () => {
  assert.equal(srs.isDue({}, NOW), true);
  assert.equal(srs.isDue({ dueAt: NOW + 1 }, NOW), false);
  assert.equal(srs.isDue({ dueAt: NOW }, NOW), true);
});
