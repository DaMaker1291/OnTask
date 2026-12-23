# Round 38 teaching audit: faults from the installed Round 37 click-through

Date: 23 December 2026

## What this round is

A real learner click-through of the installed Round 37 build (main at `bc9a7ac`,
`/Applications/OnTask.app` on sb's iMac) confirmed that the Round 37 fixes work:
specific hints, a wrong-answer reason, a new re-teach, and a teach-back that
rejects vague answers. It also found eight remaining faults. This round fixes
those eight faults in the shared teaching pipeline, not one lesson at a time.

No app-closing behaviour was added. No macOS build, install, or app on sb's Mac
was touched.

**Limit, stated plainly:** a walk, a unit test, or a passing gate proves that the
lesson text, feedback and retry path exist and behave as coded. It does **not**
prove that a child learned from it. No child was tested, and the Electron UI
tests ran on Linux under Xvfb, not on the iMac.

## Fixes per fault

### 1. Course lessons repeated one concept paragraph and one worked example

- `src/core/lesson.js`: when steps share the same explanation, the first step
  keeps the shared paragraph; each later step gets `This question focuses on:
  <rule for this step> <best matching shared sentence> The question asks:
  <prompt>`. The shared paragraph is no longer the whole teaching.
- The quote-stripping and best-sentence selection were fixed so a liquid step
  now picks the liquid sentence, not the solid sentence.
- `varyRepeatedExamples` varies examples inside a lesson. In physics, step 1
  keeps the 4 ohm / 3 A example and step 2 gets a different example.
- English Lit, chemistry and physics now have 15 to 17 distinct explanations
  across their steps (not 1).

### 2. Wrong feedback rarely named a misconception

- `src/core/lesson.js`: `heuristicDiagnosis` adds a diagnosis line for:
  sign slip, unit or conversion slip, reversed rule (reciprocal or flipped
  inequality), and mixed up two ideas. Authored diagnoses from `Teaching.diagnose`
  still take priority.
- `src/renderer/ui-actions.js`: feedback shows the diagnosis first
  (`data-wrong-diagnosis`, with `data-misconception`), then the reason line
  (`data-wrong-reason`), then the rule (`data-rule-why`) once.
- A wrong choice answer gets the mixed-up-ideas line; numeric and typed wrong
  answers get sign, unit, reversed-rule or mixed-up lines when the pattern fits.

### 3. Physics repeated the reason line twice

- `src/core/lesson.js`: `wrongReasonFor` no longer appends the rule `why`; it
  only names what the learner wrote and the expected answer.
- `src/renderer/ui-actions.js`: the wrong-feedback box renders one reason line
  and one rule line.

### 4. UKChO choice feedback said `You answered "#0"`

- `src/core/lesson.js`: `learnerAnswerText` maps a choice index or `#index` to
  the option text, and `wrongReasonFor` uses it.
- UKChO bronze now shows `You answered “[Ar]4d10”. The answer this step needs
  is “[Kr]4d10 5s1”.`

### 5. Choice and numeric retries had no step-by-step path

- `src/core/lesson.js`: `attachRetryPath` and `retryPathStepsFor` now give every
  retry a path. A valid faded worked example is used when it is a different
  problem; otherwise the path uses masked re-teach or hint sentences, then a
  final question line.
- Checked on UKChO choice, chemistry choice and numeric, and IMO numeric
  retries. The last path line always ends with `?`.

### 6. Teach-back points were meta and chemistry hints were letter counts

- `src/core/lessons/olympiad-ukcho.js`: four recap arrays were rewritten as real
  chemistry ideas. "Real source: …", "Official answers: …" and "All questions in
  this lesson are real UKChO…" are gone.
- `src/core/lesson.js`: `isJunkTeachPoint` filters meta/spec lines; `cleanPointText`
  strips prefixes such as "This question focuses on:" and "Another way to see
  it:"; rebuilt teach-back points come from real sentences, not filler.
- English Lit's second teach-back point is now an idea about the Birlings'
  status obsession, not a spec line.
- `descriptionCueFor` and `conceptCueFor` replace letter/word-count hints with
  concept cues. Chemistry step 0 now gets: `Think about the description:
  Particles packed closely in a fixed regular arrangement that vibrate about
  fixed positions. Which key term matches it?`
- `isLetterCountHint` makes old letter/word-count hints weak, so they are
  replaced. A whole-bank scan finds none left.

### 7. Physics path joined two sentences with no space

- `src/renderer/ui-actions.js`: the worked path renders a space before the
  `<small>` reason tag (`</span>' + (w.why ? ' <small>'`).
- `src/core/teaching.js`: the first-line reason uses the first sentence of the
  re-teach, shortened and stripped of `Key idea:`, max 220 characters.

### 8. Audit left 66 lessons / 161 step flags

- `scripts/teaching-audit-walk.js`: the walker now uses the same leak check as
  the lesson engine (`Lesson.exampleShowsAnswer`), so its flags match real
  lesson content. It also flags choice/numeric retries with no path.
- `src/core/lesson.js`:
  - `exampleShowsAnswer` is comma-aware, handles negative answers, and treats
    an answer number anywhere in the last meaningful sentence as a leak (not
    only the final number).
  - `fadeShownAnswer` and `fadeRegion` mask answer phrases and numbers,
    including repeated occurrences.
  - `fallbackExampleFor` builds a readable masked example and keeps the
    `Spanish — English` pair shape for vocabulary.
  - Vocabulary pair examples are not replaced with generic text; if repeated
    they rotate only to safe, non-leaking orders.
  - Near-repeat re-teaches are detected by word overlap, and rebuilds skip a
    `Key idea` or `Hint` that repeats the first explanation.
  - The clean pipeline runs fade, vary, fade, vary, and then hints, so a
    generated variation cannot reintroduce an answer leak.

## Flag count

- Round 37 report listed **66 lessons / 161 step flags**.
- Before this round's edits, re-scanning with the shared engine leak check and
  the same walker gave **63 lessons / 150 step flags**: 109 example-answer
  leaks and 41 near-repeat re-teaches. The difference from 161 came from walker
  false positives (accent normalization and comma thousands such as `3,200`),
  which the shared leak check does not count.
- After the edits, a full walk of all **1,596 built-in lessons** gives
  **0 lessons / 0 step flags**. All 161 flags from Round 37 are cleared, with
  0 left in the walker.

## Gate results

- `npm test` (full unit suite): 393 tests, 392 pass, 1 skipped, 0 fail
  (`out/r38-npm-test.log`).
- Focused Round 25, 28, 37 and 38 tests: pass (`out/r38-targeted2.log`).
- 11 validators: all exit 0 (`out/r38-validators-run.log`), including
  `validate-maths-flow.js`, which caught bad generated examples during this
  round and now reports 0 failures, and `validate-spanish-vocab.js`, which
  reports 0 failures.
- Affected Electron UI tests (lesson lock, lesson browser, subject lessons,
  olympiad IMO, olympiad IChO and BIO): all 5 tests pass under Xvfb.
  The combined run passed 4 and the 5th hit the 30 s launch timeout; rerunning
  that test alone passed (`out/r38-ui.log`, `out/r38-ui-icho.log`).
  Two old test expectations were updated on purpose: Round 25 now expects the
  chemistry concept-cue hint, not the old letter-count hint; the renderer
  source pattern still expects the `fb.why` guard while showing one reason line
  and one rule line.

## What is still weak

- Hints and diagnosis lines are selected by rules and keyword overlap. They can
  still miss a misconception that the rules do not recognise, or name a
  plausible but wrong one.
- Some repeated practice examples are simple rotations or masked fallback
  sentences. They are varied and do not leak answers, but they are not always
  as rich as the first worked example.
- The teach-back check still rewards key ideas and sentence overlap. A learner
  could write the right words without understanding them.
- The step-by-step path on a retry shows the method; it does not check that the
  learner read it.
- Validation was on Linux. The installed macOS build was not rebuilt or
  clicked through in this round.
