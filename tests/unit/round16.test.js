'use strict';
/*
 * Round 16 tests: negation-aware proof rubric marking, safe external source
 * links for IMO / UKChO / BBO lessons, countdown wrapping CSS, proof-review
 * spacing rules and the whiteboard willReadFrequently canvas.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Lesson = require('../../src/core/lesson');
const Bank = require('../../src/core/lesson-bank');
const Engine = require('../../src/core/engine');

const NOW = new Date(2026, 11, 18, 9, 0, 0).getTime();
const ALL = Bank.allLessons().map(raw => Lesson.cleanLesson(raw, { source: 'builtin' }));
const BY_ID = {};
ALL.forEach(l => { BY_ID[l.id] = l; });
const ROOT = path.join(__dirname, '..', '..');

function fresh() {
  const e = new Engine(Engine.createInitialState(NOW), NOW);
  e.completeSetup({ studentName: 'Shaurjesh', className: 'Year 11', teacherName: 'Ms Patel' }, NOW);
  return e;
}

test('rubric marking does not credit negated or missing-step sentences', () => {
  const q = BY_ID['imo-sl-p1'].steps[0].question;
  const oddRow = 'Rules out any odd prime factor using a suitable divisor';
  const powRow = 'Controls powers of 2 and concludes n ≤ 12';
  const verifyRow = 'Verifies n = 1, 2, 4, 12 satisfy the condition';
  const restRow = 'Checks the remaining divisors to finish the list';
  const bad = [
    'I did not write the odd prime factor step or the power of 2 step properly',
    "I didn't write the odd prime factor step or the power of 2 step properly",
    'I did not write the odd prime factor step.',
    'No odd prime factor step was written.',
    'I failed to write the power of 2 step.',
    'I cannot prove the odd prime factor part.',
    'I could not do the power of 2 case.',
    'Without the odd prime factor step I cannot finish.',
    'I skipped the power of 2 step.',
    'I missed the odd prime factor case.',
    'I am not sure about the power of 2 step.',
    'I think maybe the odd prime factor works.',
    'The odd prime factor step is missing from my proof.',
    'What is missing: the odd prime factor step and the power of 2 step.'
  ];
  bad.forEach(ans => {
    const r = Lesson.markAnswer(q, ans).result;
    assert.ok(!r.pointsHit.includes(oddRow), 'negated answer must not earn odd prime factor row: ' + ans);
    assert.ok(!r.pointsHit.includes(powRow), 'negated answer must not earn power of 2 row: ' + ans);
  });
  const exact = Lesson.markAnswer(q, bad[0]);
  assert.equal(exact.correct, false);
  assert.equal(exact.result.pointsHit.length, 0, 'negated sentence earns no rubric rows');

  // Same ideas asserted without a negation still earn the rows.
  const good = Lesson.markAnswer(q, 'Verify 1, 2, 4 and 12 work. I used the odd prime factor argument and controlled the power of 2 case, then checked the remaining divisors.');
  assert.equal(good.correct, true);
  assert.deepEqual(good.result.pointsHit.slice().sort(), [verifyRow, oddRow, powRow, restRow].sort());
  assert.deepEqual(good.result.pointsMissed, []);

  const goodOne = Lesson.markAnswer(q, 'I wrote the odd prime factor step clearly.');
  assert.ok(goodOne.result.pointsHit.includes(oddRow), 'asserted odd prime factor row is credited');
  assert.ok(!goodOne.result.pointsHit.includes(powRow), 'unrelated power row stays missed');
  const goodTwo = Lesson.markAnswer(q, 'I proved the power of 2 case clearly.');
  assert.ok(goodTwo.result.pointsHit.includes(powRow), 'asserted power of 2 row is credited');

  // A phrase that itself starts with "no" stays credited when asserted.
  const phys = Lesson.normalizeQuestion({ type: 'written', prompt: 'Explain why the acceleration is zero.', keyPoints: [{ label: 'no resultant force', any: ['no resultant force', 'zero resultant'] }, { label: 'constant velocity', any: ['constant velocity', 'steady speed'] }], minPoints: 2, model: 'No resultant force and constant velocity.', why: '', reteach: '' });
  const physMark = Lesson.markAnswer(phys, 'No resultant force means constant velocity.');
  assert.equal(physMark.correct, true, 'asserted "no resultant force" does not negate later key points');
  assert.equal(physMark.result.pointsHit.length, 2);
});

test('IMO, UKChO and BBO source URLs render as safe external-link anchors with the exact URL', () => {
  const cases = [
    { id: 'imo-sl-p1', url: 'https://www.imo-official.org/problems/IMO2024SL.pdf', textUrl: 'https://www.imo-official.org/problems/IMO2024SL.pdf' },
    { id: 'ukcho-r1-bronze', url: 'https://edu.rsc.org/uk-chemistry-olympiad/chemistry-olympiad-past-papers/1641.article', textUrl: 'https://edu.rsc.org/download?ac=533932' },
    { id: 'bbo-cell-membrane', url: 'https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf', textUrl: 'https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/11/BBO_sample_paper.pdf' }
  ];
  cases.forEach(c => {
    const l = BY_ID[c.id];
    assert.ok(l, 'lesson exists: ' + c.id);
    assert.equal(l.sourceUrl, c.url, c.id + ' has the exact real source URL');
    const box = Lesson.sourceLinkHtml(l);
    const anchor = '<a class="source-link" href="' + c.url + '" data-action="openExternalLink" data-url="' + c.url + '" target="_blank" rel="noopener noreferrer">' + c.url + '</a>';
    assert.ok(box.includes(anchor), c.id + ' source box has the exact external-link anchor and visible URL');
    assert.ok(box.includes('data-lesson-source'), c.id + ' source box marker');
    // Source URLs inside lesson text become anchors too.
    const text = l.steps.map(s => (s.teach || '') + '\n' + (s.example || '') + '\n' + ((s.question && s.question.prompt) || '')).join('\n');
    const linked = Lesson.sourceTextHtml(text);
    assert.ok(linked.includes('data-action="openExternalLink"'), c.id + ' lesson text has source anchors');
    assert.ok(linked.includes('href="' + c.textUrl + '"'), c.id + ' lesson text keeps the exact URL as href');
    assert.ok(linked.includes('>' + c.textUrl + '</a>'), c.id + ' URL stays visible as link text');
    // And the running lesson allowlists exactly those source URLs.
    const e = fresh();
    e.startLesson({ lessonId: c.id }, NOW);
    const urls = e.activeLessonSourceUrls();
    assert.ok(urls.includes(c.url), c.id + ' active lesson allowlists its source URL');
    assert.ok(urls.includes('https://british-biology-olympiad.s3.amazonaws.com/media/medialibrary/2017/10/BBO_sample_paper_answers.pdf') || c.id !== 'bbo-cell-membrane', 'BBO allowlists the official answer key too');
    assert.ok(!urls.includes('https://example.com/not-a-source'), c.id + ' allowlist does not contain unrelated URLs');
  });
});

test('Today card countdown CSS wraps at whole words and stacks in the side column', () => {
  const css = fs.readFileSync(path.join(ROOT, 'src/renderer/styles.css'), 'utf8');
  const nameRule = /\.planner-count-name\s*\{([^}]*)\}/.exec(css);
  assert.ok(nameRule, 'planner-count-name rule exists');
  assert.ok(!/overflow-wrap:\s*anywhere/.test(nameRule[1]), 'subject name must not break mid-word');
  assert.ok(!/word-break:\s*break-all/.test(nameRule[1]), 'subject name must not use break-all');
  assert.match(nameRule[1], /word-break:\s*keep-all|overflow-wrap:\s*normal/, 'subject name keeps whole words');
  const liRule = /\.planner-count-list li\s*\{([^}]*)\}/.exec(css);
  assert.ok(liRule && /display:\s*flex/.test(liRule[1]) && /flex-wrap:\s*wrap/.test(liRule[1]), 'countdown rows flex-wrap as a unit');
  assert.match(css, /\.today-side \.planner-today-grid\s*\{[^}]*grid-template-columns:\s*1fr/, 'Today card side column stacks its panels');
});

test('proof review rows separate the title and missed rows in the hub and planner', () => {
  const core = fs.readFileSync(path.join(ROOT, 'src/renderer/ui-core.js'), 'utf8');
  const planner = fs.readFileSync(path.join(ROOT, 'src/renderer/ui-planner.js'), 'utf8');
  const css = fs.readFileSync(path.join(ROOT, 'src/renderer/styles.css'), 'utf8');
  assert.match(core, /<strong>' \+ esc\(e\.topicTitle \|\| e\.lessonTitle \|\| e\.lessonId \|\| 'Proof review'\) \+ '<\/strong><span class="oly-proof-review-missed">Missed: '/, 'hub proof review has a separated missed label');
  assert.match(planner, /<strong>' \+ esc\(q\.topicTitle \|\| q\.lessonId\) \+ '<\/strong><span class="planner-proof-review-missed">Missed: '/, 'planner proof review has a separated missed label');
  assert.match(css, /\.oly-proof-review-row strong\s*\{[^}]*display:\s*block/, 'hub proof review title is a block line');
  assert.match(css, /\.planner-proof-review-list li strong\s*\{[^}]*display:\s*block/, 'planner proof review title is a block line');
});

test('whiteboard canvas uses willReadFrequently to stop the 2D context warning', () => {
  const src = fs.readFileSync(path.join(ROOT, 'src/main/whiteboard-server.js'), 'utf8');
  assert.ok(src.includes("getContext('2d',{willReadFrequently:true})"), 'whiteboard canvas requests willReadFrequently');
});

test('marking note copy is honest key-point wording on the proof feedback screens', () => {
  const src = fs.readFileSync(path.join(ROOT, 'src/renderer/ui-actions.js'), 'utf8');
  assert.ok(src.includes('Marking is key-point matching. It can miss nuance; it is not examiner-level marking.'), 'marking note says key-point matching and not examiner-level');
  assert.ok(src.includes('data-mark-note'), 'marking note is shown on lesson and whiteboard feedback');
  assert.ok(!/examiner-level marking[^<]*that marks/i.test(src), 'no claim of examiner-level marking');
});
