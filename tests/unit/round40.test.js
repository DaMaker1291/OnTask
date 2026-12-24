'use strict';
/* Round 40: fixes from the real Mac test: nested scan, scheme ranking, whole band, model label. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');

const Mode = require('../../src/core/past-paper-mode');
const { OnTaskService } = require('../../src/main/service');
const { TestAdapter } = require('../../src/main/mac-adapter');

const ROOT = path.resolve(__dirname, '..', '..');

function setupService() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r40-svc-'));
  const svc = new OnTaskService({
    dataDir: dir, adapter: new TestAdapter(), testMode: true, platform: 'linux', callbacks: {}
  });
  return { svc: svc, dir: dir };
}
function writePdf(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text || '%PDF-1.4\npdf bytes');
}

test('Round 40: folder scan finds PDFs in subfolders, keeps duplicate names distinct and caps a very large folder', () => {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r40-papers-'));
  const outsideDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r40-outside-'));
  writePdf(path.join(folder, 'root.pdf'));
  writePdf(path.join(folder, '2023', 'June', 'Physics Paper QP.pdf'), '%PDF-1.4\n2023 question paper');
  writePdf(path.join(folder, '2023', 'June', 'Physics Paper MS.pdf'));
  writePdf(path.join(folder, '2024', 'June', 'Physics Paper QP.pdf'), '%PDF-1.4\n2024 question paper');
  fs.writeFileSync(path.join(folder, '2023', 'June', 'notes.txt'), 'not a pdf');
  const outside = path.join(outsideDir, 'outside.pdf');
  writePdf(outside);

  const { svc } = setupService();
  const info = svc.pastPapersSetFolder(folder);
  assert.equal(info.lastFolder, folder);
  assert.equal(info.truncated, false);
  assert.deepEqual(info.files.map(f => f.name), [
    'root.pdf', 'Physics Paper MS.pdf', 'Physics Paper QP.pdf', 'Physics Paper QP.pdf'
  ].sort((a, b) => a.localeCompare(b)));
  const nested = info.files.filter(f => f.name === 'Physics Paper QP.pdf');
  assert.equal(nested.length, 2, 'two PDFs with the same name in different subfolders stay separate');
  assert.deepEqual(nested.map(f => f.rel).sort(), [
    '2023/June/Physics Paper QP.pdf', '2024/June/Physics Paper QP.pdf'
  ]);
  assert.deepEqual(nested.map(f => f.subfolder).sort(), ['2023/June', '2024/June']);
  assert.equal(new Set(info.files.map(f => f.rel || f.name)).size, info.files.length);
  assert.deepEqual(
    info.files.map(f => f.rel),
    info.files.map(f => f.rel).slice().sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase(), undefined, { numeric: true, sensitivity: 'base' }))
  );
  const read = svc.pastPapersReadPdf(path.join(folder, '2024', 'June', 'Physics Paper QP.pdf'));
  assert.equal(read.name, 'Physics Paper QP.pdf');
  assert.equal(read.rel, '2024/June/Physics Paper QP.pdf');
  assert.match(Buffer.from(read.base64, 'base64').toString('utf8'), /2024 question paper/);
  assert.throws(() => svc.pastPapersReadPdf(outside), /not in the chosen past papers folder/);

  // The selected parent folder can contain nested PDFs, and very large folders are capped.
  const large = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r40-large-'));
  for (let i = 0; i < 505; i += 1) {
    writePdf(path.join(large, 'batch-' + String(Math.floor(i / 100)), 'paper-' + String(i).padStart(3, '0') + '.pdf'));
  }
  const capped = svc.pastPapersSetFolder(large);
  assert.equal(capped.files.length, 500);
  assert.equal(capped.truncated, true);
  assert.equal(capped.totalFound, 505);
  assert.equal(capped.limit, 500);

  const ui = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'ui-pastpapers.js'), 'utf8');
  assert.match(ui, /function pdfLabel\(f\)/);
  assert.match(ui, /f\.subfolder/);
  assert.match(ui, /Showing the first .* PDFs found/);
});

test('Round 40: mark-scheme suggestion ranks exact base first, then same series and paper number, and avoids a wrong paper number', () => {
  const names = ['Physics Paper 2 MS.pdf', 'Physics Paper MS.pdf', 'Physics Paper 2 QP.pdf'];
  // The old similarity score liked "Paper 2 MS" more. The exact base minus MS must win.
  assert.equal(Mode.suggestMarkScheme('Physics Paper QP.pdf', names), 'Physics Paper MS.pdf');
  assert.equal(Mode.suggestMarkScheme('Physics Paper 2 QP.pdf', names), 'Physics Paper 2 MS.pdf');

  const seriesNames = ['9709_s23_ms_12_extra.pdf', '9709_s23_ms_13_extra.pdf', '9709_w23_ms_12_extra.pdf'];
  assert.equal(Mode.suggestMarkScheme('9709_s23_qp_12.pdf', seriesNames), '9709_s23_ms_12_extra.pdf');

  // The wrong paper number is more textually similar, but a same-number scheme exists.
  const wrongNumber = ['9709_s23_ms_13_retake.pdf', '9709_s23_ms_12.pdf'];
  assert.equal(Mode.suggestMarkScheme('9709_s23_qp_12_retake.pdf', wrongNumber), '9709_s23_ms_12.pdf');
  assert.equal(Mode.suggestMarkScheme('Physics Paper 2 QP.pdf', ['Physics Paper 3 MS.pdf', 'Physics Paper 2 MS.pdf']), 'Physics Paper 2 MS.pdf');
});

test('Round 40: mark-scheme band keeps all parts across a standalone mark and a page break, and stops only at the next question', () => {
  const page1 = [
    '1(a) State two properties of ionic compounds.',
    '(1) high melting point',
    '5',
    'Page 3'
  ].join('\n');
  const page2 = [
    '1(b) Explain why sodium chloride conducts when molten.',
    '(1) ions are free to move',
    '(2)',
    '2 Explain why magnesium has a high melting point. (3)'
  ].join('\n');
  const band = Mode.extractMarkSchemeFromPages([page1, page2], '1');
  assert.equal(band.found, true);
  assert.equal(band.text, [
    '1(a) State two properties of ionic compounds.',
    '(1) high melting point',
    '5',
    'Page 3',
    '1(b) Explain why sodium chloride conducts when molten.',
    '(1) ions are free to move',
    '(2)'
  ].join('\n'), 'official wording is unchanged and part (b) is kept after the page break');
  assert.match(band.text, /1\(b\) Explain why sodium chloride conducts when molten/);
  assert.doesNotMatch(band.text, /2 Explain why magnesium/);
  assert.ok(band.lines.includes('5'), 'the standalone mark stays in the band');

  // Round 46: asking for a specific part reads only that part's band and stops at the sibling part.
  const partBand = Mode.extractMarkSchemeFromPages([page1, page2], '1(a)');
  assert.equal(partBand.found, true);
  assert.match(partBand.text, /1\(a\) State two properties of ionic compounds/);
  assert.doesNotMatch(partBand.text, /1\(b\) Explain why sodium chloride conducts when molten/);
  assert.doesNotMatch(partBand.text, /2 Explain why magnesium/);

  // A bare number equal to the next question does not stop the band if the next line is part (b) of this question.
  const bareNext = Mode.extractMarkSchemeFromPages(['4(a) First part\n5\n4(b) Second part\n5 Next question'], '4');
  assert.match(bareNext.text, /4\(b\) Second part/);
  assert.doesNotMatch(bareNext.text, /Next question/);
});

test('Round 40: the result label shows the recorded Groq model and hides it for built-in rules', () => {
  assert.equal(Mode.examinerLabel({ model: 'openai/gpt-oss-120b' }), 'Marked by Groq AI · openai/gpt-oss-120b');
  assert.equal(Mode.examinerLabel({ model: 'openai/gpt-oss-120b', source: 'groq' }), 'Marked by Groq AI · openai/gpt-oss-120b');
  assert.equal(Mode.examinerLabel({ model: 'built-in rules' }), '');
  assert.equal(Mode.examinerLabel({ model: 'built-in rules', source: 'rules' }), '');
  assert.equal(Mode.examinerLabel({ model: 'anything', provider: 'rules' }), '');
  assert.equal(Mode.examinerLabel({ model: '' }), '');
  assert.equal(Mode.examinerLabel({}), '');

  const ui = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'ui-pastpapers.js'), 'utf8');
  assert.match(ui, /const examiner = PastPaperMode\.examinerLabel\(r\)/);
  assert.match(ui, /pp-examiner-label/);
  assert.match(ui, /\(examiner \? '<p class="pp-examiner-label">' \+ esc\(examiner\) \+ '<\/p>' : ''\)/);
});
