'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const unlock = require('../../src/core/unlock');

test('generated codes are 5 groups of 4 unambiguous characters', () => {
  for (let i = 0; i < 5; i++) {
    const code = unlock.generateCode();
    assert.match(code, /^[A-HJ-NP-Z2-9]{4}(-[A-HJ-NP-Z2-9]{4}){4}$/);
    assert.equal(unlock.normalizeCode(code).length, 20);
  }
});

test('normalizeCode ignores case, spaces and dashes', () => {
  assert.equal(unlock.normalizeCode(' ab-cd efgh '), 'ABCDEFGH');
});

test('record stores only a salted hash and verifies the same code', () => {
  const code = 'ON-TASK-2026';
  const rec = unlock.createRecord(code);
  assert.deepEqual(Object.keys(rec).sort(), ['codeHash', 'codeSalt']);
  assert.ok(!JSON.stringify(rec).includes('ONTASK2026'));
  assert.equal(unlock.verifyCode('on task 2026', rec), true);
  assert.equal(unlock.verifyCode('ON-TASK-2027', rec), false);
  assert.equal(unlock.verifyCode('', rec), false);
  assert.equal(unlock.verifyCode(code, null), false);
});

test('two records for the same code use different salts', () => {
  const a = unlock.createRecord('SAME-CODE-1234');
  const b = unlock.createRecord('SAME-CODE-1234');
  assert.notEqual(a.codeSalt, b.codeSalt);
  assert.notEqual(a.codeHash, b.codeHash);
});
