'use strict';
/* Round 39: real Past papers mode. Pairing, strict prompt, JSON parsing, error states, offline attempts. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');

const Mode = require('../../src/core/past-paper-mode');
const Marker = require('../../src/core/past-paper-marker');
const Store = require('../../src/core/past-paper-store');
const { OnTaskService } = require('../../src/main/service');
const { TestAdapter } = require('../../src/main/mac-adapter');

const ROOT = path.resolve(__dirname, '..', '..');
const KEY = 'gsk_round39_secret_key_1234567890abcdef';

function reply(content, status) {
  const s = status || 200;
  return {
    ok: s >= 200 && s < 300, status: s,
    text: async function () { return typeof content === 'string' ? content : JSON.stringify(content); },
    json: async function () { return typeof content === 'string' ? JSON.parse(content) : content; }
  };
}
function fakeGroq(opts) {
  const o = opts || {};
  const calls = [];
  const fetchImpl = async function (url, init) {
    const body = init && init.body ? JSON.parse(String(init.body)) : null;
    calls.push({ url: String(url), method: (init && init.method) || 'GET', headers: (init && init.headers) || {}, body: body });
    if (o.offline) { const e = new TypeError('fetch failed'); e.code = 'ENOTFOUND'; throw e; }
    if (o.status && o.status !== 200) return reply({ error: { message: o.errorMessage || 'Bad request' } }, o.status);
    if (o.malformed) return reply('not json at all');
    if (o.empty) return reply({ choices: [{ message: { content: '' } }] });
    const content = typeof o.content === 'string' ? o.content : JSON.stringify(o.content || {});
    return reply({ choices: [{ message: { content: content } }] });
  };
  return { fetchImpl: fetchImpl, calls: calls };
}
function setupService(opts) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r39-svc-'));
  const o = opts || {};
  const svc = new OnTaskService({
    dataDir: dir, adapter: new TestAdapter(), testMode: true, platform: 'linux', callbacks: {},
    defaultPastPapersFolder: '', pastPaperFetchImpl: o.fetchImpl || null
  });
  if (o.ai) svc.engine.state.settings.ai = Object.assign({}, svc.engine.state.settings.ai, o.ai);
  return { svc: svc, dir: dir };
}

const QUESTION = '1(a) State two properties of ionic compounds. (2 marks)';
const SCHEME = '1(a) State two properties of ionic compounds\n• high melting point (1)\n• conducts electricity when molten (1)\n1(b) Explain why sodium chloride conducts when molten. (2 marks)';
const VALID = {
  marksAwarded: 1, marksAvailable: 2,
  earned: [{ point: 'high melting point', quote: 'high melting point', marks: 1 }],
  missed: [{ point: 'conducts electricity when molten', quote: 'conduct electricity when solid', why: 'The answer says solid, not molten.' }],
  why: ['The answer says solid, not molten.']
};
const MARK_INPUT = {
  questionNumber: '1(a)', questionText: '1(a) State two properties of ionic compounds. (2 marks)',
  markSchemeText: '1(a) State two properties of ionic compounds\n• high melting point (1)\n• conducts electricity when molten (1)',
  answer: 'They have a high melting point. They conduct electricity when solid.', marksAvailable: 2
};

test('Round 39: pairing suggests a matching mark scheme by similar filename and never pairs without one', () => {
  const names = ['9709_s23_qp_12.pdf', '9709_s23_ms_12.pdf', 'other_qp.pdf', 'notes.txt'];
  assert.equal(Mode.suggestMarkScheme('9709_s23_qp_12.pdf', names), '9709_s23_ms_12.pdf');
  assert.equal(Mode.isMarkSchemeName('9709_s23_ms_12.pdf'), true);
  assert.equal(Mode.isQuestionPaperName('9709_s23_qp_12.pdf'), true);
  const ok = Mode.pairingStatus('9709_s23_qp_12.pdf', '9709_s23_ms_12.pdf', names);
  assert.equal(ok.ok, true);
  assert.equal(ok.state, 'paired');
  assert.match(ok.message, /Question paper: 9709_s23_qp_12 · Mark scheme: 9709_s23_ms_12/);
  const noScheme = Mode.pairingStatus('paper1_qp.pdf', '', ['paper1_qp.pdf', 'paper2_qp.pdf']);
  assert.equal(noScheme.ok, false);
  assert.equal(noScheme.state, 'no-scheme');
  assert.match(noScheme.message, /No mark scheme PDF was found/);
  assert.equal(Mode.pairingStatus('paper1_qp.pdf', 'paper1_qp.pdf', ['paper1_qp.pdf']).state, 'same-file');
  assert.equal(Mode.pairingStatus('', '', []).state, 'no-question');
});

test('Round 39: question text, paper marks and the exact mark scheme band are read from extracted PDF text', () => {
  const q = Mode.extractQuestionFromPages([QUESTION + '\n2 Explain why magnesium has a high melting point. (3 marks)'], '1(a)');
  assert.equal(q.found, true);
  assert.equal(q.marksAvailable, 2);
  assert.equal(q.marksRaw, '(2 marks)');
  assert.match(q.questionText, /State two properties of ionic compounds/);
  assert.doesNotMatch(q.questionText, /magnesium/);
  const s = Mode.extractMarkSchemeFromPages([SCHEME], '1(a)');
  assert.equal(s.found, true);
  assert.match(s.text, /high melting point \(1\)/);
  assert.match(s.text, /conducts electricity when molten \(1\)/);
  // Round 46: a specific part gets only its own mark-scheme band; the whole question still keeps all parts.
  assert.doesNotMatch(s.text, /1\(b\)/);
  const whole = Mode.extractMarkSchemeFromPages([SCHEME], '1');
  assert.match(whole.text, /1\(b\) Explain why/);
  const missing = Mode.extractQuestionFromPages(['No numbered question here'], '3');
  assert.equal(missing.found, false);
  assert.equal(missing.errorState, 'question-not-found');
  assert.equal(Mode.nextQuestionNumber('1(a)'), '1(b)');
  assert.equal(Mode.nextQuestionNumber('4'), '5');
});

test('Round 39: strict examiner prompt contains the schema, temperature 0, no-invention rules and the real inputs', () => {
  const p = Marker.buildStrictExaminerPrompt(MARK_INPUT);
  assert.equal(p.temperature, 0);
  assert.ok(p.system.includes('"marksAwarded"'));
  assert.ok(p.system.includes('"marksAvailable"'));
  assert.ok(p.system.includes('"earned"'));
  assert.ok(p.system.includes('"missed"'));
  assert.ok(p.system.includes('"why"'));
  assert.match(p.system, /Award a mark ONLY when the learner answer matches a mark-scheme point/i);
  assert.match(p.system, /No benefit of the doubt/i);
  assert.match(p.system, /No marks for restating the question/i);
  assert.match(p.system, /Use the exact mark-scheme wording/i);
  assert.match(p.system, /Never invent a mark-scheme point/i);
  assert.match(p.system, /unclear, missing or does not match/i);
  assert.match(p.system, /\{"error":"plain reason"\}/);
  assert.ok(p.user.includes(MARK_INPUT.questionText));
  assert.ok(p.user.includes('high melting point (1)'));
  assert.ok(p.user.includes('conducts electricity when molten (1)'));
  assert.ok(p.user.includes(MARK_INPUT.answer));
  assert.ok(p.user.includes('Marks available on the paper: 2'));
});

test('Round 39: strict JSON parsing accepts a valid quoted mark and rejects invented or inconsistent marks', () => {
  const ok = Marker.parseStrictMarkJson(JSON.stringify(VALID), { marksAvailable: 2, markSchemeText: MARK_INPUT.markSchemeText });
  assert.equal(ok.ok, true);
  assert.equal(ok.mark.marksAwarded, 1);
  assert.equal(ok.mark.earned[0].quote, 'high melting point');
  assert.equal(ok.mark.missed[0].why, 'The answer says solid, not molten.');
  assert.equal(ok.mark.why.length, 1);
  const fenced = Marker.parseStrictMarkJson('```json\n' + JSON.stringify(VALID) + '\n```', { marksAvailable: 2, markSchemeText: MARK_INPUT.markSchemeText });
  assert.equal(fenced.ok, true);
  const invented = JSON.parse(JSON.stringify(VALID));
  invented.earned[0].point = 'made up quantum reason';
  const inv = Marker.parseStrictMarkJson(JSON.stringify(invented), { marksAvailable: 2, markSchemeText: MARK_INPUT.markSchemeText });
  assert.equal(inv.ok, false);
  assert.equal(inv.errorState, 'unclear');
  assert.match(inv.message, /not in the real mark scheme/);
  const badSum = JSON.parse(JSON.stringify(VALID));
  badSum.marksAwarded = 2;
  assert.equal(Marker.parseStrictMarkJson(JSON.stringify(badSum), { marksAvailable: 2, markSchemeText: MARK_INPUT.markSchemeText }).ok, false);
  const wrongTotal = JSON.parse(JSON.stringify(VALID));
  wrongTotal.marksAvailable = 5;
  assert.equal(Marker.parseStrictMarkJson(JSON.stringify(wrongTotal), { marksAvailable: 2, markSchemeText: MARK_INPUT.markSchemeText }).errorState, 'unclear');
  const noWhy = JSON.parse(JSON.stringify(VALID));
  noWhy.why = [];
  assert.equal(Marker.parseStrictMarkJson(JSON.stringify(noWhy), { marksAvailable: 2, markSchemeText: MARK_INPUT.markSchemeText }).ok, false);
  assert.equal(Marker.parseStrictMarkJson('not json', { marksAvailable: 2 }).ok, false);
  const unclear = Marker.parseStrictMarkJson('{"error":"The question text is missing."}', { marksAvailable: 2 });
  assert.equal(unclear.ok, false);
  assert.equal(unclear.errorState, 'unclear');
  assert.match(unclear.message, /missing/);
});

test('Round 39: fake Groq marking sends one strict low-temperature request and returns no fake marks on failures', async () => {
  const settingsAi = { groqAi: true, groqApiKey: KEY };
  const goodFake = fakeGroq({ content: VALID });
  const ok = await Marker.markWithGroq(MARK_INPUT, { settingsAi, fetchImpl: goodFake.fetchImpl });
  assert.equal(ok.ok, true);
  assert.equal(ok.mark.marksAwarded, 1);
  assert.equal(goodFake.calls.length, 1);
  const call = goodFake.calls[0];
  assert.equal(call.url, 'https://api.groq.com/openai/v1/chat/completions');
  assert.equal(call.method, 'POST');
  assert.equal(call.headers.Authorization, 'Bearer ' + KEY);
  assert.equal(call.body.model, 'openai/gpt-oss-120b');
  assert.equal(call.body.temperature, 0);
  assert.equal(call.body.response_format.type, 'json_object');
  assert.equal(call.body.messages.length, 2);
  assert.match(call.body.messages[0].content, /Never invent a mark-scheme point/);
  assert.ok(call.body.messages[1].content.includes('high melting point (1)'));

  const noKeyFake = fakeGroq({ offline: true });
  const noKey = await Marker.markWithGroq(MARK_INPUT, { settingsAi: { groqAi: true, groqApiKey: '' }, fetchImpl: noKeyFake.fetchImpl });
  assert.equal(noKey.ok, false);
  assert.equal(noKey.errorState, 'no-key');
  assert.equal(noKeyFake.calls.length, 0, 'no request is made without a key');
  const off = await Marker.markWithGroq(MARK_INPUT, { settingsAi: { groqAi: false, groqApiKey: KEY }, fetchImpl: noKeyFake.fetchImpl });
  assert.equal(off.ok, false);
  assert.equal(off.errorState, 'off');
  assert.equal(noKeyFake.calls.length, 0);

  const offlineFake = fakeGroq({ offline: true });
  const offline = await Marker.markWithGroq(MARK_INPUT, { settingsAi, fetchImpl: offlineFake.fetchImpl });
  assert.equal(offline.ok, false);
  assert.equal(offline.errorState, 'offline');
  assert.match(offline.message, /No marks were shown/);
  const limitFake = fakeGroq({ status: 429, errorMessage: 'Rate limit reached' });
  const limit = await Marker.markWithGroq(MARK_INPUT, { settingsAi, fetchImpl: limitFake.fetchImpl });
  assert.equal(limit.ok, false);
  assert.equal(limit.errorState, 'limit');
  assert.match(limit.message, /limit was reached/);
  assert.match(limit.message, /No marks were shown/);
  const badJsonFake = fakeGroq({ malformed: true });
  const badJson = await Marker.markWithGroq(MARK_INPUT, { settingsAi, fetchImpl: badJsonFake.fetchImpl });
  assert.equal(badJson.ok, false);
  assert.equal(badJson.errorState, 'bad-mark');
  const inventedFake = fakeGroq({ content: (() => { const x = JSON.parse(JSON.stringify(VALID)); x.earned[0].point = 'invented point'; return x; })() });
  const invented = await Marker.markWithGroq(MARK_INPUT, { settingsAi, fetchImpl: inventedFake.fetchImpl });
  assert.equal(invented.ok, false);
  assert.equal(invented.mark, undefined);
  assert.match(invented.message, /not in the real mark scheme/);
  const emptyAnswer = await Marker.markWithGroq(Object.assign({}, MARK_INPUT, { answer: '   ' }), { settingsAi, fetchImpl: fakeGroq({ content: VALID }).fetchImpl });
  assert.equal(emptyAnswer.ok, false);
  assert.equal(emptyAnswer.errorState, 'empty-answer');
});

test('Round 39: folder reading remembers the folder, lists only PDFs, reads bytes and refuses paths outside the folder', () => {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r39-papers-'));
  const sub = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r39-other-'));
  const qPath = path.join(folder, '9709_s23_qp_12.pdf');
  const msPath = path.join(folder, '9709_s23_ms_12.pdf');
  fs.writeFileSync(qPath, '%PDF-1.4\nquestion paper bytes');
  fs.writeFileSync(msPath, '%PDF-1.4\nmark scheme bytes');
  fs.writeFileSync(path.join(folder, 'notes.txt'), 'not a pdf');
  const outside = path.join(sub, 'outside.pdf');
  fs.writeFileSync(outside, '%PDF-1.4\noutside');
  const before = fs.readFileSync(qPath, 'utf8');
  const { svc, dir } = setupService({});
  const info = svc.pastPapersSetFolder(folder);
  assert.equal(info.lastFolder, folder);
  assert.deepEqual(info.files.map(f => f.name), ['9709_s23_ms_12.pdf', '9709_s23_qp_12.pdf']);
  const read = svc.pastPapersReadPdf(qPath);
  assert.equal(read.name, '9709_s23_qp_12.pdf');
  assert.equal(Buffer.from(read.base64, 'base64').toString('utf8'), before);
  assert.throws(() => svc.pastPapersReadPdf(outside), /not in the chosen past papers folder/);
  assert.equal(fs.readFileSync(qPath, 'utf8'), before, 'the paper file is not changed');
  const { svc: svc2 } = setupService({});
  // A new service with the same data folder sees the remembered folder.
  const svc3 = new OnTaskService({ dataDir: dir, adapter: new TestAdapter(), testMode: true, platform: 'linux', callbacks: {}, defaultPastPapersFolder: '' });
  assert.equal(svc3.pastPapersGetState().lastFolder, folder);
  assert.equal(svc.pastPapersListFolder().files.length, 2);
  assert.deepEqual(svc.pastPapersSuggestMatch('9709_s23_qp_12.pdf', info.files.map(f => f.name)).suggestion, '9709_s23_ms_12.pdf');
  assert.equal(svc2.pastPapersGetState().lastFolder, '');
  const noKeyFake = fakeGroq({ offline: true });
  const s = setupService({ ai: { groqAi: true, groqApiKey: '' }, fetchImpl: noKeyFake.fetchImpl });
  return s.svc.pastPapersMark(MARK_INPUT).then(function (res) {
    assert.equal(res.ok, false);
    assert.equal(res.errorState, 'no-key');
    assert.equal(noKeyFake.calls.length, 0);
  });
});

test('Round 39: each marked attempt is saved offline as JSON in the app data folder and can be reviewed later', async () => {
  const { svc, dir } = setupService({ ai: { groqAi: true, groqApiKey: KEY }, fetchImpl: fakeGroq({ content: VALID }).fetchImpl });
  const marked = await svc.pastPapersMark(MARK_INPUT);
  assert.equal(marked.ok, true);
  const record = {
    id: '20261223-abc123', paperName: '9709_s23_qp_12', schemeName: '9709_s23_ms_12', page: 1,
    questionNumber: '1(a)', questionText: MARK_INPUT.questionText, markSchemeText: MARK_INPUT.markSchemeText,
    answer: MARK_INPUT.answer, marksAwarded: marked.mark.marksAwarded, marksAvailable: marked.mark.marksAvailable,
    earned: marked.mark.earned, missed: marked.mark.missed, why: marked.mark.why, model: marked.model
  };
  const saved = svc.pastPapersSaveAttempt(record);
  assert.equal(saved.id, '20261223-abc123');
  const file = path.join(dir, 'past-paper-attempts', 'attempt-20261223-abc123.json');
  assert.equal(fs.existsSync(file), true);
  const onDisk = JSON.parse(fs.readFileSync(file, 'utf8'));
  assert.equal(onDisk.marksAwarded, 1);
  assert.equal(onDisk.marksAvailable, 2);
  assert.equal(onDisk.markSchemeText, MARK_INPUT.markSchemeText);
  assert.equal(onDisk.earned[0].quote, 'high melting point');
  assert.equal(onDisk.missed[0].why, 'The answer says solid, not molten.');
  const state = svc.pastPapersGetState();
  assert.equal(state.attempts.length, 1);
  assert.equal(state.attempts[0].id, '20261223-abc123');
  assert.equal(svc.pastPapersGetAttempt('20261223-abc123').attempt.questionNumber, '1(a)');
  assert.throws(() => svc.pastPapersSaveAttempt({ questionNumber: '1' }), /missing/);
  assert.equal(Store.loadMode(dir).lastFolder, '');
  // No lesson bank or fake scheme is used by the past paper marker.
  const markerSrc = fs.readFileSync(path.join(ROOT, 'src', 'core', 'past-paper-marker.js'), 'utf8');
  assert.doesNotMatch(markerSrc, /lesson-bank|past-papers-data|local-rubric/);
});

test('Round 39: UI wiring is separate from lessons, keeps 8 mobile tabs, and has no app-closing calls', () => {
  const core = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'ui-core.js'), 'utf8');
  assert.match(core, /view: 'pastpapers'[\s\S]*?hideMobile: true/);
  assert.match(core, /UI\.view === 'pastpapers'[\s\S]*?pastPapersView\(\)/);
  const html = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'index.html'), 'utf8');
  assert.match(html, /vendor\/pdf\.js/);
  assert.match(html, /past-paper-mode\.js/);
  assert.match(html, /ui-pastpapers\.js/);
  assert.match(html, /worker-src 'self' blob:/);
  const ui = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'ui-pastpapers.js'), 'utf8');
  assert.match(ui, /PastPaperMode\.pairingStatus/);
  assert.match(ui, /api\.pastPapersReadPdf/);
  assert.match(ui, /api\.pastPapersMark/);
  assert.match(ui, /api\.pastPapersSaveAttempt/);
  assert.match(ui, /No lesson steps and no hints before marking/);
  ['src/core/past-paper-mode.js', 'src/core/past-paper-marker.js', 'src/core/past-paper-store.js', 'src/renderer/ui-pastpapers.js'].forEach(function (rel) {
    const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    assert.ok(!/app\.quit\s*\(|terminateApp\s*\(|process\.exit\s*\(|SIGTERM|SIGKILL|\.kill\s*\(/i.test(src), rel + ' must not quit or kill apps');
  });
  const preload = fs.readFileSync(path.join(ROOT, 'src', 'preload', 'preload.js'), 'utf8');
  ['pastPapersChooseFolder', 'pastPapersReadPdf', 'pastPapersMark', 'pastPapersSaveAttempt'].forEach(function (m) { assert.ok(preload.includes("'" + m + "'")); });
});

test('Round 39: no text layer, unreadable PDF and unclear inputs give plain messages and no fake marks', async () => {
  assert.equal(Mode.hasTextLayer(['   \n  ', '']), false);
  assert.equal(Mode.hasTextLayer(['\n1(a) A real question (2 marks)']), true);
  const noText = Mode.extractQuestionFromPages(['   \n'], '1');
  assert.equal(noText.found, false);
  const noTextScheme = Mode.extractMarkSchemeFromPages(['   '], '1');
  assert.equal(noTextScheme.found, false);
  assert.match(noTextScheme.message, /Nothing will be marked/);
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r39-bad-'));
  const { svc } = setupService({});
  svc.pastPapersSetFolder(folder);
  assert.throws(() => svc.pastPapersReadPdf(path.join(folder, 'missing.pdf')), /could not be read/);
  const fake = fakeGroq({ content: VALID });
  const settingsAi = { groqAi: true, groqApiKey: KEY };
  const unclear = await Marker.markWithGroq(Object.assign({}, MARK_INPUT, { questionText: '' }), { settingsAi, fetchImpl: fake.fetchImpl });
  assert.equal(unclear.ok, false);
  assert.equal(unclear.errorState, 'unclear');
  assert.equal(unclear.mark, undefined);
  assert.equal(fake.calls.length, 0, 'unclear inputs never reach Groq');
  const noMarks = await Marker.markWithGroq(Object.assign({}, MARK_INPUT, { marksAvailable: null }), { settingsAi, fetchImpl: fake.fetchImpl });
  assert.equal(noMarks.ok, false);
  assert.equal(noMarks.errorState, 'unclear');
  assert.equal(noMarks.mark, undefined);
  assert.equal(fake.calls.length, 0);
});
