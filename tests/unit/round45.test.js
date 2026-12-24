'use strict';
/* Round 45: hide the scheme before marking, default Mac folder, classify past papers by subject. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');

const Mode = require('../../src/core/past-paper-mode');
const { OnTaskService, DEFAULT_PAST_PAPERS_FOLDER } = require('../../src/main/service');
const { TestAdapter } = require('../../src/main/mac-adapter');
const ROOT = path.resolve(__dirname, '..', '..');

const EXAM_COVER = [
  'Pearson Edexcel International GCSE',
  'MATHEMATICS A',
  'Paper 1 (Core)',
  'Time allowed: 1 hour 30 minutes',
  'Answer all questions.',
  'Total marks: 100'
].join('\n');

function escapePdfText(s) { return String(s).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)'); }
function makePdf(lines) {
  const content = 'BT /F1 12 Tf 50 780 Td 16 TL\n' + lines.map(function (l) { return '(' + escapePdfText(l) + ') Tj T*'; }).join('\n') + '\nET\n';
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    '<< /Length ' + Buffer.byteLength(content) + ' >>\nstream\n' + content + 'endstream'
  ];
  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  objects.forEach(function (obj, i) {
    offsets.push(Buffer.byteLength(pdf));
    pdf += (i + 1) + ' 0 obj\n' + obj + '\nendobj\n';
  });
  const xref = Buffer.byteLength(pdf);
  pdf += 'xref\n0 ' + (objects.length + 1) + '\n0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i += 1) pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
  pdf += 'trailer\n<< /Size ' + (objects.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n';
  return pdf;
}
function writePdf(file, lines) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, makePdf(lines));
}
function snapshotDir(dir) {
  const out = {};
  function walk(cur, rel) {
    fs.readdirSync(cur, { withFileTypes: true }).forEach(function (x) {
      const abs = path.join(cur, x.name);
      const r = rel ? rel + '/' + x.name : x.name;
      if (x.isDirectory()) walk(abs, r);
      else out[r] = fs.readFileSync(abs).toString('base64');
    });
  }
  walk(dir, '');
  return out;
}

test('Round 45: realistic past-paper folder names classify as paper, mark scheme or skip', () => {
  const paper = Mode.classifyPaperFile('Jan 2020 Core Paper.pdf', '7. Revision/2020/Jan/Jan 2020 Core Paper.pdf', EXAM_COVER);
  assert.equal(paper.kind, 'paper');
  assert.equal(paper.subject, 'maths');
  assert.equal(paper.subjectLabel, 'Maths');
  // "7. Revision" is a folder name, not a reason to skip a real question paper.
  assert.equal(Mode.classifyPaperFile('Jan 2020 Core Paper.pdf', '7. Revision/2020/Jan/Jan 2020 Core Paper.pdf', '').kind, 'paper');

  const scheme = Mode.classifyPaperFile('Jan 2020 Core Paper MS.pdf', '7. Revision/2020/Jan/Jan 2020 Core Paper MS.pdf', 'Mark Scheme\nQuestion Answer Notes Marks');
  assert.equal(scheme.kind, 'mark-scheme');
  assert.equal(Mode.classifyPaperFile('Jan 2020 Core Paper MS.pdf', '', '').kind, 'mark-scheme');

  for (const name of ['Revision notes.pdf', 'Formula sheet.pdf', '5ths Revision list for Trials.pdf', 'Topic booklet - Biology.pdf', 'Specification.pdf', 'Worksheet 1 - Algebra.pdf', 'Practice Paper 1.pdf', 'Mock Paper 1.pdf']) {
    const res = Mode.classifyPaperFile(name, '7. Revision/2020/' + name, '');
    assert.equal(res.kind, 'skip', name + ' should be skipped');
  }
  assert.equal(Mode.classifyPaperFile('Jan 2020 Core Paper MS.pdf', '', '').subject, 'other');
});

test('Round 45: ambiguous files need real exam cover text, and mark schemes can be found from text', () => {
  assert.equal(Mode.classifyPaperFile('Document 1.pdf', '', EXAM_COVER).kind, 'paper');
  assert.equal(Mode.classifyPaperFile('Document 1.pdf', '', EXAM_COVER).subject, 'maths');
  assert.equal(Mode.classifyPaperFile('Document 2.pdf', '', 'Revision notes\nCells and photosynthesis\nKey words').kind, 'skip');
  assert.equal(Mode.classifyPaperFile('Document 3.pdf', '', '').kind, 'skip');
  assert.equal(Mode.classifyPaperFile('Document 4.pdf', '', 'Mark Scheme\nQuestion Answer Notes Marks').kind, 'mark-scheme');

  assert.equal(Mode.classifyPaperFile('4BI1_01_que_20200115.pdf', '', '').kind, 'paper');
  assert.equal(Mode.classifyPaperFile('4BI1_01_que_20200115.pdf', '', '').subject, 'biology');
  assert.equal(Mode.classifyPaperFile('4BI1_01_msc_20200115.pdf', '', '').kind, 'mark-scheme');
  assert.equal(Mode.classifyPaperFile('4BI1_01_msc_20200115.pdf', '', '').subject, 'biology');
  assert.equal(Mode.suggestMarkScheme('4BI1_01_que_20200115.pdf', ['4BI1_01_que_20200115.pdf', '4BI1_01_msc_20200115.pdf']), '4BI1_01_msc_20200115.pdf');
});

test('Round 45: subject tags come from folder names and paper text', () => {
  const cases = [
    ['Jan 2020 Paper.pdf', 'Biology/Jan 2020 Paper.pdf', '', 'biology', 'Biology'],
    ['Paper 2.pdf', '7. Revision/2020/Jan/Paper 2.pdf', 'CHEMISTRY 0620/22', 'chemistry', 'Chemistry'],
    ['Physics Paper 1.pdf', '7. Revision/Physics Paper 1.pdf', '', 'physics', 'Physics'],
    ['Jan 2020 Core Paper.pdf', '7. Revision/2020/Jan/Jan 2020 Core Paper.pdf', 'MATHEMATICS', 'maths', 'Maths'],
    ['Computer Science Paper 1.pdf', '7. Revision/Computer Science Paper 1.pdf', '', 'computer-science', 'Computer Science'],
    ['Paper 1.pdf', 'Geography/Paper 1.pdf', '', 'geography', 'Geography'],
    ['Paper 2.pdf', '7. Revision/2020/Jan/Paper 2.pdf', 'SPANISH 0530/22', 'spanish', 'Spanish'],
    ['English Language Paper 1.pdf', '7. Revision/English Language Paper 1.pdf', '', 'english', 'English'],
    ['DT Jan 2020 Paper.pdf', '7. Revision/DT Jan 2020 Paper.pdf', '', 'dt', 'DT'],
    ['Paper 1.pdf', '7. Revision/2020/Jan/Paper 1.pdf', 'Design and Technology', 'dt', 'DT'],
    ['Jan 2020 Paper 1.pdf', '7. Revision/2020/Jan/Jan 2020 Paper 1.pdf', '', 'other', 'Other']
  ];
  for (const c of cases) {
    const res = Mode.classifyPaperFile(c[0], c[1], c[2]);
    assert.equal(res.kind, 'paper', c[0] + ' should be a paper');
    assert.equal(res.subject, c[3], c[0] + ' subject key');
    assert.equal(res.subjectLabel, c[4], c[0] + ' subject label');
  }
});

test('Round 45: the library pairs mark schemes, drops unpaired schemes and non-papers, and counts subjects', () => {
  const entries = [
    { name: 'Jan 2020 Core Paper.pdf', rel: '7. Revision/2020/Jan/Jan 2020 Core Paper.pdf', text: EXAM_COVER },
    { name: 'Jan 2020 Core Paper MS.pdf', rel: '7. Revision/2020/Jan/Jan 2020 Core Paper MS.pdf', text: 'Mark Scheme\nQuestion Answer Notes Marks' },
    { name: 'Jan 2021 Core Paper.pdf', rel: '7. Revision/2021/Jan/Jan 2021 Core Paper.pdf', text: EXAM_COVER },
    { name: 'Jan 2021 Core Paper MS.pdf', rel: '7. Revision/2021/Jan/Jan 2021 Core Paper MS.pdf', text: 'Mark Scheme' },
    { name: 'Jan 2020 Paper 1.pdf', rel: '7. Revision/Biology/Jan 2020 Paper 1.pdf', text: 'BIOLOGY\nTime allowed: 1 hour 15 minutes\nAnswer all questions.\nTotal marks: 80' },
    { name: 'Jan 2020 Paper 1 MS.pdf', rel: '7. Revision/Biology/Jan 2020 Paper 1 MS.pdf', text: 'Mark Scheme' },
    { name: 'Revision notes.pdf', rel: '7. Revision/Revision notes.pdf', text: 'Revision notes' },
    { name: 'Formula sheet.pdf', rel: '7. Revision/Formula sheet.pdf', text: 'Formula sheet' },
    { name: '5ths Revision list for Trials.pdf', rel: '7. Revision/5ths Revision list for Trials.pdf', text: '' },
    { name: 'Orphan MS.pdf', rel: '7. Revision/Orphan MS.pdf', text: 'Mark Scheme' }
  ];
  const lib = Mode.buildPastPaperLibrary(entries);
  assert.equal(lib.papers.length, 3);
  assert.equal(lib.papers[0].scheme.rel, '7. Revision/2020/Jan/Jan 2020 Core Paper MS.pdf');
  assert.equal(lib.papers[1].scheme.rel, '7. Revision/2021/Jan/Jan 2021 Core Paper MS.pdf');
  assert.equal(lib.papers[2].scheme.rel, '7. Revision/Biology/Jan 2020 Paper 1 MS.pdf');
  assert.deepEqual(lib.subjects, [
    { key: 'maths', label: 'Maths', count: 2 },
    { key: 'biology', label: 'Biology', count: 1 }
  ]);
  assert.deepEqual(lib.summary, { totalScanned: 10, papersKept: 3, markSchemesPaired: 3, filesSkipped: 4 });
  assert.equal(lib.files.length, 6, 'kept files are the papers and their paired mark schemes only');
  assert.equal(lib.files.every(function (f) { return !Object.prototype.hasOwnProperty.call(f, 'text'); }), true, 'first-page text is not sent back');
  assert.equal(lib.papers.every(function (p) { return !Object.prototype.hasOwnProperty.call(p, 'text'); }), true);
  const skippedNames = lib.skipped.map(function (s) { return s.name; });
  assert.ok(skippedNames.includes('Revision notes.pdf'));
  assert.ok(skippedNames.includes('Formula sheet.pdf'));
  assert.ok(skippedNames.includes('5ths Revision list for Trials.pdf'));
  const orphan = lib.skipped.find(function (s) { return s.name === 'Orphan MS.pdf'; });
  assert.equal(orphan.kind, 'mark-scheme');
  assert.equal(orphan.reason, 'unpaired-mark-scheme');
  assert.equal(lib.files.some(function (f) { return f.name === 'Revision notes.pdf'; }), false);
  assert.equal(lib.files.some(function (f) { return f.name === 'Orphan MS.pdf'; }), false);

  // A unique exact base still pairs across folders (for example a separate Mark Schemes folder).
  const cross = Mode.buildPastPaperLibrary([
    { name: 'Jan 2020 Core Paper.pdf', rel: '2020/Jan/Jan 2020 Core Paper.pdf', text: EXAM_COVER },
    { name: 'Jan 2020 Core Paper MS.pdf', rel: 'Mark Schemes/Jan 2020 Core Paper MS.pdf', text: 'Mark Scheme' }
  ]);
  assert.equal(cross.papers.length, 1);
  assert.equal(cross.papers[0].scheme.rel, 'Mark Schemes/Jan 2020 Core Paper MS.pdf');
  assert.equal(cross.summary.markSchemesPaired, 1);
  assert.equal(cross.summary.filesSkipped, 0);
});

test('Round 45: the service defaults to the Mac folder read-only, scans PDF text and still allows Choose folder', async () => {
  assert.equal(DEFAULT_PAST_PAPERS_FOLDER, '/Users/shaurjeshbasu/Downloads/untitled folder');
  const papersDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r45-papers-'));
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r45-data-'));
  writePdf(path.join(papersDir, '7. Revision', '2020', 'Jan', 'Jan 2020 Core Paper.pdf'), ['Pearson Edexcel International GCSE', 'MATHEMATICS A', 'Paper 1 (Core)', 'Time allowed: 1 hour 30 minutes', 'Answer all questions.', 'Total marks: 100']);
  writePdf(path.join(papersDir, '7. Revision', '2020', 'Jan', 'Jan 2020 Core Paper MS.pdf'), ['Mark Scheme', 'Question Answer Notes Marks', '1(a) State two properties. (2)']);
  writePdf(path.join(papersDir, '7. Revision', 'Document 1.pdf'), ['Pearson Edexcel International GCSE', 'MATHEMATICS A', 'Time allowed: 1 hour', 'Answer all questions.', 'Total marks: 60']);
  writePdf(path.join(papersDir, '7. Revision', 'Document 2.pdf'), ['Revision notes', 'Cells and photosynthesis', 'Key words']);
  fs.mkdirSync(path.join(papersDir, '7. Revision', '2020', 'Jan'), { recursive: true });
  fs.writeFileSync(path.join(papersDir, '7. Revision', 'Revision notes.pdf'), '%PDF-1.4\nnot read for skip');
  fs.writeFileSync(path.join(papersDir, '7. Revision', 'Formula sheet.pdf'), '%PDF-1.4\nnot read for skip');
  fs.writeFileSync(path.join(papersDir, '7. Revision', '5ths Revision list for Trials.pdf'), '%PDF-1.4\nnot read for skip');
  writePdf(path.join(papersDir, '7. Revision', 'Orphan MS.pdf'), ['Mark Scheme', 'Question Answer Notes Marks']);

  const before = snapshotDir(papersDir);
  const svc = new OnTaskService({
    dataDir: dataDir, adapter: new TestAdapter(), testMode: true, platform: 'linux', callbacks: {},
    defaultPastPapersFolder: papersDir
  });
  const state = svc.pastPapersGetState();
  assert.equal(state.lastFolder, papersDir, 'opens on the default folder when it exists');
  const listed = svc.pastPapersListFolder();
  assert.equal(listed.files.length, 8, 'all PDFs are still listed for the folder scan');
  const scanned = await svc.pastPapersScanFolder();
  assert.equal(scanned.lastFolder, papersDir);
  assert.equal(scanned.summary.totalScanned, 8);
  assert.equal(scanned.summary.papersKept, 2);
  assert.equal(scanned.summary.markSchemesPaired, 1);
  assert.equal(scanned.summary.filesSkipped, 5);
  const core = scanned.papers.find(function (p) { return p.name === 'Jan 2020 Core Paper.pdf'; });
  assert.ok(core);
  assert.equal(core.subject, 'maths');
  assert.equal(core.schemeRel, '7. Revision/2020/Jan/Jan 2020 Core Paper MS.pdf');
  const generic = scanned.papers.find(function (p) { return p.name === 'Document 1.pdf'; });
  assert.ok(generic, 'first-page text keeps an exam paper with a generic file name');
  assert.equal(generic.subject, 'maths');
  assert.equal(generic.schemeRel, '');
  assert.equal(scanned.skipped.some(function (s) { return s.name === 'Document 2.pdf'; }), true, 'revision text skips a generic file name');
  assert.equal(scanned.skipped.some(function (s) { return s.name === 'Orphan MS.pdf' && s.reason === 'unpaired-mark-scheme'; }), true);
  assert.deepEqual(scanned.subjects, [{ key: 'maths', label: 'Maths', count: 2 }]);
  assert.equal(scanned.files.some(function (f) { return f.name === 'Revision notes.pdf'; }), false, 'revision notes are not put into OnTask');

  const read = svc.pastPapersReadPdf(path.join(papersDir, '7. Revision', '2020', 'Jan', 'Jan 2020 Core Paper.pdf'));
  assert.equal(read.name, 'Jan 2020 Core Paper.pdf');
  assert.deepEqual(snapshotDir(papersDir), before, 'scanning, reading and listing never change the papers folder');

  const otherDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r45-other-'));
  writePdf(path.join(otherDir, 'Biology Paper 1.pdf'), ['BIOLOGY', 'Time allowed: 1 hour', 'Answer all questions.', 'Total marks: 60']);
  const chosen = svc.pastPapersSetFolder(otherDir);
  assert.equal(chosen.lastFolder, otherDir);
  assert.equal(svc.pastPapersGetState().lastFolder, otherDir, 'Choose folder overrides the default folder');
  const otherScan = await svc.pastPapersScanFolder();
  assert.equal(otherScan.papers.length, 1);
  assert.equal(otherScan.papers[0].subject, 'biology');

  const missing = new OnTaskService({
    dataDir: fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r45-missing-')), adapter: new TestAdapter(), testMode: true, platform: 'linux', callbacks: {},
    defaultPastPapersFolder: path.join(os.tmpdir(), 'ontask-r45-does-not-exist-' + process.pid)
  });
  assert.equal(missing.pastPapersGetState().lastFolder, '', 'the default is ignored when the folder does not exist');
  assert.equal((await missing.pastPapersScanFolder()).summary.totalScanned, 0);
});

test('Round 45: the pre-answer page has no mark scheme text or band in the DOM', () => {
  const ui = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'ui-pastpapers.js'), 'utf8');
  assert.doesNotMatch(ui, /pp-scheme-band/, 'the pre-answer scheme band is gone from the UI code');
  assert.match(ui, /Mark scheme appears after you mark your answer\./, 'a plain note replaces the band');
  const workStart = ui.indexOf('function workHtml()');
  const workEnd = ui.indexOf('function scanSummaryHtml()');
  assert.ok(workStart >= 0 && workEnd > workStart, 'workHtml is found');
  const work = ui.slice(workStart, workEnd);
  assert.doesNotMatch(work, /esc\(P\.schemeText|normalisePrivateUse\(P\.schemeText|markSchemeText|pp-scheme-pre|pp-scheme-band/, 'workHtml never renders the scheme text');
  assert.doesNotMatch(work, /P\.schemeText\s*\+/, 'workHtml never concatenates the scheme text into HTML');
  assert.match(work, /Mark scheme appears after you mark your answer\./);
  const infoStart = ui.indexOf('function updateInfoDom()');
  const infoEnd = ui.indexOf('function setPageStatus(');
  assert.ok(infoStart >= 0 && infoEnd > infoStart, 'updateInfoDom is found');
  const info = ui.slice(infoStart, infoEnd);
  assert.doesNotMatch(info, /schemeText|markSchemeText|pp-scheme/, 'updateInfoDom never writes the scheme into the DOM');
  assert.match(ui, /normalisePrivateUse\(r\.markSchemeText/, 'the result screen still shows the official mark scheme');
  assert.match(ui, /markSchemeText: PastPaperMode\.normalisePrivateUse\(P\.schemeText\)/, 'the scheme is still sent to marking from private state');
  assert.match(ui, /api\.pastPapersScanFolder/, 'the UI uses the classifier scan on load');
  assert.match(ui, /api\.pastPapersMark/);
  assert.match(ui, /api\.pastPapersSaveAttempt/);
  assert.match(ui, /ppFilterSubject/);
  assert.match(ui, /ppOpenListedPaper/);
  assert.match(ui, /data-pp-scan-summary/);
  assert.match(ui, /Skipped /);
  assert.match(ui, /Kept /);
  const preload = fs.readFileSync(path.join(ROOT, 'src', 'preload', 'preload.js'), 'utf8');
  assert.match(preload, /'pastPapersScanFolder'/);
  const css = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'styles.css'), 'utf8');
  assert.match(css, /\.pp-subject-filter/);
  assert.match(css, /\.pp-paper-list/);
});
