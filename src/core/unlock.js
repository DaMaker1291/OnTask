'use strict';
const crypto = require('crypto');

// No I, L, O, 0 or 1: these are easy to mix up when copying a code from paper.
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const GROUPS = 5;
const GROUP_SIZE = 4;

function normalizeCode(input) {
  return String(input == null ? '' : input).toUpperCase().replace(/[^A-Z0-9]/g, '');
}

function generateCode() {
  const groups = [];
  for (let g = 0; g < GROUPS; g++) {
    let part = '';
    for (let i = 0; i < GROUP_SIZE; i++) part += ALPHABET[crypto.randomInt(ALPHABET.length)];
    groups.push(part);
  }
  return groups.join('-');
}

function hashUnlockCode(code, saltHex) {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(normalizeCode(code), Buffer.from(salt, 'hex'), 32, { N: 16384, r: 8, p: 1 }).toString('hex');
  return { hash, salt };
}

function createRecord(code) {
  // Returns the only form of the code that is saved: a salted one-way fingerprint.
  const { hash, salt } = hashUnlockCode(code);
  return { codeHash: hash, codeSalt: salt };
}

function verifyCode(code, record) {
  if (!record || !record.codeHash || !record.codeSalt) return false;
  const candidate = normalizeCode(code);
  if (!candidate) return false;
  try {
    const got = crypto.scryptSync(candidate, Buffer.from(record.codeSalt, 'hex'), 32, { N: 16384, r: 8, p: 1 });
    const want = Buffer.from(record.codeHash, 'hex');
    return got.length === want.length && crypto.timingSafeEqual(got, want);
  } catch (e) { return false; }
}

module.exports = { ALPHABET, GROUPS, GROUP_SIZE, normalizeCode, generateCode, hashUnlockCode, createRecord, verifyCode };
