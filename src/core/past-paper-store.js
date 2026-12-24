'use strict';
/*
 * Round 39: offline storage for the Past papers mode.
 * Settings (last chosen folder) and one JSON file per saved attempt live in
 * the app data folder. No network. Never copies or edits papers.
 */
const fs = require('fs');
const path = require('path');

const MODE_FILE = 'past-paper-mode.json';
const ATTEMPTS_DIR = 'past-paper-attempts';

function ensureDir(dir) { fs.mkdirSync(dir, { recursive: true }); }
function modePath(dataDir) { return path.join(dataDir, MODE_FILE); }
function attemptsDir(dataDir) { return path.join(dataDir, ATTEMPTS_DIR); }

function loadMode(dataDir) {
  try {
    const raw = fs.readFileSync(modePath(dataDir), 'utf8');
    const parsed = JSON.parse(raw);
    return { lastFolder: parsed && typeof parsed.lastFolder === 'string' ? parsed.lastFolder : '' };
  } catch (e) {
    return { lastFolder: '' };
  }
}
function saveMode(dataDir, patch) {
  ensureDir(dataDir);
  const cur = loadMode(dataDir);
  const next = { lastFolder: patch && patch.lastFolder != null ? String(patch.lastFolder) : cur.lastFolder };
  const tmp = modePath(dataDir) + '.tmp-' + process.pid;
  fs.writeFileSync(tmp, JSON.stringify(next, null, 2));
  fs.renameSync(tmp, modePath(dataDir));
  return next;
}

function cleanId(v) { return String(v == null ? '' : v).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 80); }
function makeAttemptId() {
  const stamp = new Date().toISOString().replace(/[^0-9]/g, '').slice(0, 14);
  const rand = Math.random().toString(36).slice(2, 8);
  return stamp + '-' + rand;
}
function validateAttempt(attempt) {
  const a = attempt && typeof attempt === 'object' ? attempt : {};
  const errs = [];
  if (!String(a.questionNumber == null ? '' : a.questionNumber).trim()) errs.push('questionNumber');
  if (!String(a.questionText == null ? '' : a.questionText).trim()) errs.push('questionText');
  if (!String(a.markSchemeText == null ? '' : a.markSchemeText).trim()) errs.push('markSchemeText');
  if (!String(a.answer == null ? '' : a.answer).trim()) errs.push('answer');
  if (!Number.isInteger(Number(a.marksAwarded))) errs.push('marksAwarded');
  if (!Number.isInteger(Number(a.marksAvailable)) || Number(a.marksAvailable) <= 0) errs.push('marksAvailable');
  if (!Array.isArray(a.earned)) errs.push('earned');
  if (!Array.isArray(a.missed)) errs.push('missed');
  if (!Array.isArray(a.why)) errs.push('why');
  if (errs.length) throw new Error('The attempt is missing: ' + errs.join(', ') + '.');
  return true;
}
function saveAttempt(dataDir, attempt) {
  ensureDir(dataDir);
  validateAttempt(attempt);
  const dir = attemptsDir(dataDir);
  ensureDir(dir);
  const id = cleanId(attempt.id) || makeAttemptId();
  const savedAt = attempt.savedAt && !Number.isNaN(Date.parse(attempt.savedAt)) ? attempt.savedAt : new Date().toISOString();
  const record = {
    id: id, savedAt: savedAt,
    paperName: String(attempt.paperName || ''), schemeName: String(attempt.schemeName || ''),
    page: Number(attempt.page) || 1, questionNumber: String(attempt.questionNumber),
    questionText: String(attempt.questionText), markSchemeText: String(attempt.markSchemeText),
    answer: String(attempt.answer),
    marksAwarded: Number(attempt.marksAwarded), marksAvailable: Number(attempt.marksAvailable),
    earned: attempt.earned, missed: attempt.missed, why: attempt.why,
    model: String(attempt.model || ''), savedBy: 'OnTask Past papers'
  };
  const schemePage = Number(attempt.schemePage);
  const schemePageCount = Number(attempt.schemePageCount);
  if (Number.isInteger(schemePage) && schemePage > 0) record.schemePage = schemePage;
  if (Number.isInteger(schemePageCount) && schemePageCount > 0) record.schemePageCount = schemePageCount;
  const file = path.join(dir, 'attempt-' + id + '.json');
  const tmp = file + '.tmp-' + process.pid;
  fs.writeFileSync(tmp, JSON.stringify(record, null, 2));
  fs.renameSync(tmp, file);
  return record;
}
function listAttempts(dataDir) {
  const dir = attemptsDir(dataDir);
  let names = [];
  try { names = fs.readdirSync(dir); } catch (e) { return []; }
  const out = [];
  names.filter(function (n) { return /^attempt-[A-Za-z0-9_-]+\.json$/.test(n); }).forEach(function (n) {
    try {
      const rec = JSON.parse(fs.readFileSync(path.join(dir, n), 'utf8'));
      if (rec && rec.id) out.push(rec);
    } catch (e) {}
  });
  out.sort(function (a, b) { return String(b.savedAt || '').localeCompare(String(a.savedAt || '')); });
  return out;
}
function getAttempt(dataDir, id) {
  const cid = cleanId(id);
  if (!cid) return null;
  try {
    const rec = JSON.parse(fs.readFileSync(path.join(attemptsDir(dataDir), 'attempt-' + cid + '.json'), 'utf8'));
    return rec && rec.id ? rec : null;
  } catch (e) { return null; }
}

module.exports = {
  MODE_FILE: MODE_FILE, ATTEMPTS_DIR: ATTEMPTS_DIR,
  loadMode: loadMode, saveMode: saveMode, saveAttempt: saveAttempt,
  listAttempts: listAttempts, getAttempt: getAttempt, validateAttempt: validateAttempt
};
