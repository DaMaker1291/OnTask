'use strict';
/*
 * Round 22 real AI marking check.
 * Runs the real OnTask service and the real AI HTTP path against the model in
 * ONTASK_AI_* (default: local Ollama qwen2.5vl:3b) on correct, partly correct
 * and wrong answers in maths, chemistry and computing, typed and handwritten.
 * Writes docs/ai-marking-check.md with the actual results. No sound, no key is
 * written to disk or printed.
 */
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { OnTaskService } = require('../src/main/service');
const { TestAdapter } = require('../src/main/mac-adapter');
const aiMarker = require('../src/main/ai-marker');
const { renderHandwriting } = require('../tests/helpers/handwriting');

const OUT_MD = path.resolve(__dirname, '..', 'docs', 'ai-marking-check.md');

const SUBJECTS = [
  {
    key: 'maths', subject: 'Mathematics', title: 'Solve a quadratic (2 marks)',
    prompt: 'Solve x^2 - x - 6 = 0. Show both solutions. (2 marks)',
    keyPoints: [
      { label: 'x = 3', marks: 1 },
      { label: 'x = -2', marks: 1 }
    ],
    minPoints: 2,
    model: 'Factorise (x - 3)(x + 2) = 0, so x = 3 or x = -2.',
    reteach: 'Factorise the quadratic, then set each factor to zero and solve.',
    answers: {
      correct: 'x = 3 or x = -2',
      partial: 'x = 3',
      wrong: 'x = 2 or x = -3'
    }
  },
  {
    key: 'chemistry', subject: 'Chemistry', title: 'Ionic bonding (2 marks)',
    prompt: 'Explain why sodium chloride has a high melting point. (2 marks)',
    keyPoints: [
      { label: 'giant ionic lattice', marks: 1 },
      { label: 'strong electrostatic attraction between oppositely charged ions', marks: 1 }
    ],
    minPoints: 2,
    model: 'Sodium chloride is a giant ionic lattice. Strong electrostatic attraction between oppositely charged ions must be overcome.',
    reteach: 'Name the structure (giant ionic lattice) and the force (strong electrostatic attraction between oppositely charged ions).',
    answers: {
      correct: 'It is a giant ionic lattice with strong electrostatic attraction between oppositely charged ions.',
      partial: 'It is a giant ionic lattice.',
      wrong: 'It is a simple covalent molecule with weak intermolecular forces.'
    }
  },
  {
    key: 'computing', subject: 'Computer Science', title: 'Binary search (2 marks)',
    prompt: 'Explain why binary search is faster than linear search on a sorted list. (2 marks)',
    keyPoints: [
      { label: 'halves the search range each step', marks: 1 },
      { label: 'far fewer comparisons than checking each item', marks: 1 }
    ],
    minPoints: 2,
    model: 'Binary search halves the search range each step, so it needs far fewer comparisons than checking each item.',
    reteach: 'Say that it halves the remaining range each step, then say why that means far fewer comparisons.',
    answers: {
      correct: 'It halves the search range each step, so it needs far fewer comparisons than checking each item.',
      partial: 'It halves the search range each step.',
      wrong: 'It checks every item from the start of the list until it finds the answer.'
    }
  }
];

function lessonInput(s) {
  const kp = s.keyPoints.map((k) => ({ label: k.label, any: [k.label], marks: k.marks }));
  const q = {
    type: 'written', prompt: s.prompt, keyPoints: kp, minPoints: s.minPoints,
    model: s.model, why: 'Both mark-scheme points are needed for full marks.', reteach: s.reteach
  };
  return {
    title: 'AI check: ' + s.title, subject: s.subject, level: 'GCSE',
    steps: [{ title: s.title, teach: s.model, example: s.model, question: q }],
    finalCheck: q, recap: { points: [s.reteach] }
  };
}

function resetQuestion(svc) {
  const a = svc.engine.state.activeSession;
  if (!a || a.mode !== 'lesson') return;
  a.lesson.stage = 'question';
  a.lesson.stepIndex = 0;
  a.lesson.retry = null;
  a.lesson.retryWrong = 0;
  a.lesson.tries = 0;
  a.lesson.lastFeedback = null;
  a.lesson.lastReminder = '';
}

async function main() {
  if (!process.env.ONTASK_AI_PROVIDER && !process.env.ONTASK_AI_MODEL) {
    process.env.ONTASK_AI_PROVIDER = 'ollama';
    process.env.ONTASK_AI_BASE_URL = 'http://127.0.0.1:11434';
    process.env.ONTASK_AI_MODEL = 'qwen2.5vl:3b';
    process.env.ONTASK_AI_TIMEOUT_MS = '180000';
  }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-eval-'));
  const svc = new OnTaskService({ dataDir: dir, adapter: new TestAdapter(), testMode: true, platform: 'linux', callbacks: {} });
  svc.engine.completeSetup({ studentName: 'sb', className: 'Year 11' }, Date.now());
  const status = svc.getSnapshot().aiStatus;
  if (!status.configured) throw new Error('AI is not configured: ' + status.reason);
  const conn = await svc.testAiConfig({});
  const rows = [];
  const startedAll = Date.now();
  try {
    for (const s of SUBJECTS) {
      svc.flags.teacherUnlocked = true;
      const saved = svc.saveLesson(lessonInput(s));
      svc.flags.teacherUnlocked = false;
      const sessionRes = svc.startLesson({ lessonId: saved.id });
      svc.advanceLesson();
      for (const band of ['correct', 'partial', 'wrong']) {
        const answer = s.answers[band];
        // Typed answer through the real service path.
        resetQuestion(svc);
        const t0 = Date.now();
        await svc.submitLessonAnswer(answer);
        const fb = svc.engine.state.activeSession.lesson.lastFeedback || {};
        const typedRow = {
          subject: s.subject, band, mode: 'typed', input: answer,
          awarded: Number(fb.awardedMarks) || 0, total: Number(fb.totalMarks) || 0,
          correct: !!fb.correct, missed: (fb.pointsMissed || []).slice(), teach: (fb.teachPoints || []).length,
          marker: fb.marker || null, summary: fb.summary || '', ms: Date.now() - t0,
          lesson: sessionRes.lessonId
        };
        rows.push(typedRow);
        console.log('[typed] ' + s.subject + ' ' + band + ': ' + typedRow.awarded + '/' + typedRow.total + ' correct=' + typedRow.correct + ' missed=' + typedRow.missed.length + ' marker=' + (typedRow.marker && typedRow.marker.mode) + ' (' + ((typedRow.ms / 1000).toFixed(1)) + 's)');

        // Handwritten answer: render real pen strokes, read with the AI handwriting reader, then mark with the same service.
        resetQuestion(svc);
        const ink = renderHandwriting(answer, 'neat', { maxWidth: 1250, marginX: 40, marginY: 40 });
        const t1 = Date.now();
        const read = await aiMarker.readHandwriting({
          image: ink.image, subject: s.subject, title: s.title, prompt: s.prompt, strokeSummary: ink.strokes + ' pen strokes'
        }, { settingsAi: svc.engine.state.settings.ai });
        const readMs = Date.now() - t1;
        let wb = null; let transcript = '';
        if (read && read.ok && read.text) {
          transcript = String(read.text);
          const t2 = Date.now();
          wb = await svc.markWhiteboard({
            answerText: transcript,
            ink: { image: ink.image, strokes: ink.strokes, width: ink.width, height: ink.height },
            recognition: { rawText: transcript, engine: read.engine, confidence: read.confidence, ms: read.ms || readMs, edited: false }
          });
          var markMs = Date.now() - t2;
        }
        const rec = wb && wb.record ? wb.record : {};
        const handRow = {
          subject: s.subject, band, mode: 'handwritten', input: answer, transcript: transcript,
          readOk: !!(read && read.ok), readMs: readMs, readEngine: read && read.engine || '', readConfidence: read && read.confidence || 0,
          readReason: read && (read.reason || read.error) || '',
          awarded: Number(rec.awarded) || 0, total: Number(rec.total) || 0, correct: !!rec.correct,
          missed: (rec.missingPoints || []).slice(), teach: (rec.teachPoints || []).length,
          marker: rec.marker || null, summary: rec.summary || '', ms: markMs || 0
        };
        rows.push(handRow);
        console.log('[hand]  ' + s.subject + ' ' + band + ': read=' + handRow.readOk + ' "' + transcript + '" ' + handRow.awarded + '/' + handRow.total + ' correct=' + handRow.correct + ' marker=' + (handRow.marker && handRow.marker.mode) + ' (' + ((readMs / 1000).toFixed(1)) + 's read, ' + ((handRow.ms || 0) / 1000).toFixed(1) + 's mark)');
      }
      try { svc.engine.state.activeSession = null; svc._stopTimer(); } catch (e) {}
    }
    const pass = (r) => {
      if (r.band === 'correct') return r.awarded === r.total && r.total > 0 && r.correct;
      if (r.band === 'wrong') return r.awarded === 0 && r.correct === false;
      return r.awarded > 0 && r.awarded < r.total && r.correct === false && r.missed.length > 0 && r.teach > 0;
    };
    rows.forEach((r) => { r.pass = pass(r); });
    const md = [];
    md.push('# Round 22 AI marking check on real answers');
    md.push('');
    md.push('This check ran through the real OnTask service and the real AI HTTP path on the build machine, not from unit tests alone.');
    md.push('');
    md.push('- Date: ' + new Date().toISOString());
    md.push('- Model: ' + status.providerLabel + ' · ' + status.model + (status.visionModel && status.visionModel !== status.model ? ' · handwriting: ' + status.visionModel : ''));
    md.push('- Connection test: ' + (conn.ok ? 'OK' : 'FAILED') + (conn.ms ? ' (' + conn.ms + ' ms)' : '') + (conn.reason ? ' — ' + conn.reason : ''));
    md.push('- Total time: ' + ((Date.now() - startedAll) / 1000).toFixed(1) + ' s');
    md.push('- Cases passed: ' + rows.filter((r) => r.pass).length + ' of ' + rows.length);
    md.push('');
    md.push('Bands: correct should earn full marks; partly correct should earn some but not all marks with missed points and a targeted re-teach; wrong should earn 0.');
    md.push('');
    md.push('| Subject | Band | Mode | Read / input | Marks | Correct | Missed points | Re-teach tips | Marker | Time | Pass |');
    md.push('| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |');
    rows.forEach((r) => {
      const shown = r.mode === 'handwritten'
        ? (r.readOk ? 'Read: "' + String(r.transcript).replace(/\|/g, '/') + '"' : 'Not read: ' + String(r.readReason || '').replace(/\|/g, '/'))
        : String(r.input).replace(/\|/g, '/');
      const marker = r.marker && r.marker.mode === 'ai' ? 'AI (' + (r.marker.provider || '') + ')' : (r.marker && r.marker.mode === 'fallback' ? 'FALLBACK' : 'none');
      md.push('| ' + r.subject + ' | ' + r.band + ' | ' + r.mode + ' | ' + shown + ' | ' + r.awarded + ' / ' + r.total + ' | ' + (r.correct ? 'yes' : 'no') + ' | ' + (r.missed.length ? r.missed.join('; ').replace(/\|/g, '/') : '—') + ' | ' + r.teach + ' | ' + marker + ' | ' + ((r.ms || 0) / 1000).toFixed(1) + 's' + (r.mode === 'handwritten' ? ' (read ' + ((r.readMs || 0) / 1000).toFixed(1) + 's)' : '') + ' | ' + (r.pass ? 'PASS' : 'FAIL') + ' |');
    });
    md.push('');
    md.push('Notes:');
    md.push('- Typed and handwritten answers both went through the real lesson/service marking path. Handwriting was drawn as pen strokes, read by the configured AI vision model, then the read text was sent to the AI marker with the same mark scheme.');
    md.push('- A failed read is reported as a failed read (the app asks for a rewrite or typing); it is not silently marked.');
    md.push('- This is a small local model on the build machine. It is a real AI model, but it can still make marking mistakes; the UI says so on each AI mark.');
    md.push('- No audio was played during this check. The app mutes all web contents.');
    fs.mkdirSync(path.dirname(OUT_MD), { recursive: true });
    fs.writeFileSync(OUT_MD, md.join('\n') + '\n');
    fs.writeFileSync('/tmp/ai-marking-eval.json', JSON.stringify({ status, conn, rows }, null, 2));
    console.log('Wrote ' + OUT_MD + ' — passed ' + rows.filter((r) => r.pass).length + '/' + rows.length);
  } finally {
    try { svc._stopTimer(); } catch (e) {}
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {}
  }
}

main().then(() => process.exit(0)).catch((e) => { console.error('EVAL FAILED:', e && e.stack || e); process.exit(1); });
