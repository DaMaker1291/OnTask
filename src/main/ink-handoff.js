'use strict';
/*
 * Save one handwritten whiteboard answer plus the question and mark scheme
 * into a single folder, then build the Freebuff prompt that points at it.
 * Pure file helper: no network, no Electron import.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

function oneLine(v, max) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, max || 400); }
function decodePng(dataUrl) {
  const m = String(dataUrl || '').match(/^data:image\/png;base64,([A-Za-z0-9+/=\s]+)$/);
  if (!m) throw new Error('The whiteboard ink is not a PNG image.');
  const buf = Buffer.from(m[1].replace(/\s+/g, ''), 'base64');
  if (!buf.length) throw new Error('The whiteboard ink image is empty.');
  return buf;
}
function markSchemeText(meta, payload) {
  const m = meta || {};
  const lines = [];
  lines.push('Question type: ' + (m.questionType || 'written'));
  lines.push('Marks: ' + (m.marks || (m.keyPoints && m.keyPoints.length) || 1));
  if (m.unit) lines.push('Expected unit: ' + m.unit);
  const kps = Array.isArray(m.keyPoints) ? m.keyPoints : [];
  if (kps.length) {
    lines.push('', 'Mark scheme (award each point only if the answer clearly makes it):');
    kps.forEach(function (k, i) {
      lines.push((i + 1) + '. ' + (k.label || 'Key point') + (k.marks && k.marks !== 1 ? ' (' + k.marks + ' marks)' : ''));
      if (k.any && k.any.length) lines.push('   Accept: ' + k.any.join('; '));
    });
  }
  if (m.answer) lines.push('', 'Expected answer: ' + m.answer);
  if (m.model) lines.push('', 'Model answer: ' + m.model);
  if (m.why) lines.push('', 'Why: ' + m.why);
  if (m.reteach) lines.push('', 'Re-teach: ' + m.reteach);
  if (payload && payload.recognisedText) lines.push('', 'OnTask OCR draft (may contain misreads; check against the ink):', payload.recognisedText);
  return lines.join('\n');
}
function save(opts) {
  const o = opts || {};
  const png = decodePng(o.image);
  const meta = o.meta || {};
  const base = o.baseDir;
  if (!base) throw new Error('No folder is available for the Freebuff handoff.');
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
  const safeTitle = oneLine(meta.title || 'whiteboard-answer', 40).replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'whiteboard-answer';
  const folderName = stamp + '-' + safeTitle + '-' + crypto.randomBytes(3).toString('hex');
  const folder = path.join(base, folderName);
  fs.mkdirSync(folder, { recursive: true });
  const imagePath = path.join(folder, 'ink.png');
  const questionPath = path.join(folder, 'question.md');
  const promptPath = path.join(folder, 'prompt.txt');
  fs.writeFileSync(imagePath, png);
  const md = [
    '# OnTask handwritten whiteboard answer',
    '',
    '- Title: ' + oneLine(meta.title || 'OnTask question'),
    '- Subject: ' + oneLine(meta.subject || ''),
    '- Track: ' + oneLine(meta.track || ''),
    '- Question ref: ' + oneLine(meta.questionRef || ''),
    '- Step / question: ' + oneLine(meta.stepLabel || ''),
    '- Lesson id: ' + oneLine(meta.lessonId || ''),
    '- Paper id: ' + oneLine(meta.paperId || ''),
    '',
    '## Question',
    '',
    String(meta.prompt || '').slice(0, 4000),
    '',
    '## Mark scheme',
    '',
    markSchemeText(meta, o),
    '',
    '## Files in this folder',
    '',
    '- ink.png - the handwritten answer from the OnTask whiteboard',
    '- question.md - this question and mark scheme',
    '- prompt.txt - the prompt copied for Freebuff',
    ''
  ].join('\n');
  fs.writeFileSync(questionPath, md);
  const prompt = [
    'Please read my handwritten whiteboard answer and mark it point by point against the mark scheme.',
    '',
    'Folder: ' + folder,
    'Handwriting image: ' + imagePath,
    'Question and mark scheme: ' + questionPath,
    '',
    'Read the handwriting in ink.png (not the OCR draft alone). Award each mark-scheme point you can find. Name the points that are missing. Give the mark, short feedback, and teach the missing points. Do not guess: if a word or number is unclear, say so.',
    'Title: ' + oneLine(meta.title || 'OnTask question'),
    'Step or question: ' + oneLine(meta.stepLabel || ''),
    'Question: ' + oneLine(meta.prompt || '', 1200)
  ].join('\n');
  fs.writeFileSync(promptPath, prompt);
  return { folder: folder, imagePath: imagePath, questionPath: questionPath, promptPath: promptPath, prompt: prompt };
}
module.exports = { save: save, decodePng: decodePng, markSchemeText: markSchemeText };
