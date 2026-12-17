'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const srs = require('../../src/core/srs');

const NOW = new Date(2026, 11, 14, 9, 0, 0).getTime(); // Monday 14 Dec 2026, 09:00
const DAY = srs.DAY;

test('good moves one step along 1, 3, 7, 16, 35 and 60 days', () => {
  let stage = 0;
  const seen = [];
  for (let i = 0; i < 6; i++) {
    const r = srs.schedule({ stage }, 'good', NOW);
    seen.push(r.intervalDays);
    stage = r.stage;
  }
  assert.deepEqual(seen, [1, 3, 7, 16, 35, 60]);
  assert.equal(stage, 5);
  const top = srs.schedule({ stage: 5 }, 'good', NOW);
  assert.equal(top.stage, 5);
  assert.equal(top.intervalDays, 60);
});

test('again returns in 10 minutes and drops one step', () => {
  const r = srs.schedule({ stage: 2 }, 'again', NOW);
  assert.equal(r.stage, 1);
  assert.equal(r.dueAt, NOW + 10 * 60 * 1000);
  assert.equal(srs.preview({ stage: 2 }, 'again'), '10 min');
});

test('hard keeps the stage and comes back sooner than good', () => {
  const r = srs.schedule({ stage: 2 }, 'hard', NOW);
  assert.equal(r.stage, 2);
  assert.equal(r.intervalDays, 3);
  assert.equal(r.dueAt, NOW + 3 * DAY);
  const good = srs.schedule({ stage: 2 }, 'good', NOW);
  assert.ok(r.dueAt < good.dueAt);
  const first = srs.schedule({ stage: 0 }, 'hard', NOW);
  assert.equal(first.stage, 0);
  assert.equal(first.intervalDays, 0.5);
  assert.equal(first.dueAt, NOW + 12 * 60 * 60 * 1000);
});

test('easy skips a step and caps at 60 days', () => {
  const r = srs.schedule({ stage: 0 }, 'easy', NOW);
  assert.equal(r.stage, 2);
  assert.equal(r.intervalDays, 3);
  const top = srs.schedule({ stage: 5 }, 'easy', NOW);
  assert.equal(top.stage, 5);
  assert.equal(top.intervalDays, 60);
});

test('plain labels say when a card comes back', () => {
  assert.equal(srs.plainLabel(NOW - 1, NOW), 'due now');
  assert.equal(srs.plainLabel(NOW + 10 * 60 * 1000, NOW), 'in 10 min');
  assert.equal(srs.plainLabel(NOW + 2 * 60 * 60 * 1000, NOW), 'today');
  assert.equal(srs.plainLabel(NOW + DAY, NOW), 'tomorrow');
  assert.equal(srs.plainLabel(NOW + 4 * DAY, NOW), 'next on Friday');
  assert.equal(srs.plainLabel(NOW + 10 * DAY, NOW), 'on 24 Dec');
  assert.equal(srs.previewPlain({ stage: 0 }, 'again', NOW), 'in 10 min');
  assert.equal(srs.previewPlain({ stage: 0 }, 'good', NOW), 'tomorrow');
  assert.equal(srs.previewPlain({ stage: 0 }, 'hard', NOW), 'in 12 hours');
  assert.equal(srs.preview({ stage: 0 }, 'hard', NOW), '12 hours');
  assert.equal(srs.previewPlain({ stage: 0 }, 'easy', NOW), 'next on Thursday');
});

test('Hard and Good previews differ on the first step in the evening', () => {
  const evening = new Date(2026, 11, 17, 19, 0, 0).getTime();
  assert.equal(srs.previewPlain({ stage: 0 }, 'good', evening), 'tomorrow');
  assert.equal(srs.previewPlain({ stage: 0 }, 'hard', evening), 'in 12 hours');
  assert.notEqual(srs.preview({ stage: 0 }, 'hard', evening), srs.preview({ stage: 0 }, 'good', evening));
});

test('unknown rating throws', () => {
  assert.throws(() => srs.schedule({ stage: 0 }, 'perfect', NOW), /Unknown rating/);
});

test('isDue treats missing due date as due now', () => {
  assert.equal(srs.isDue({}, NOW), true);
  assert.equal(srs.isDue({ dueAt: NOW + 1 }, NOW), false);
  assert.equal(srs.isDue({ dueAt: NOW }, NOW), true);
});
