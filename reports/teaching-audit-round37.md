# Round 37 teaching audit: do OnTask lessons really teach?

Date: 23 December 2026

## What this audit is

This audit asks one question: **does a lesson teach, or does it only quiz?**

I walked real built-in lessons through the real core lesson engine
(`src/core/lesson.js` + `src/core/teaching.js`), from a zero-knowledge learner
view. The walker is `scripts/teaching-audit-walk.js`. For each step it checks:

1. **Explains before asking**: a teach text or step focus is shown first.
2. **Worked example**: shown before the question, and it must not give away the
   answer to the question that follows.
3. **Per-step help**: every question has a real hint, not an empty or generic one.
4. **Feedback says why wrong**: wrong feedback names the learner's answer, the
   expected answer, and the reason.
5. **Re-teach is a new explanation**: the re-teach must not just repeat the first
   teach paragraph.
6. **Teach-back**: the recap has at least 2 real ideas, no spec codes or filler.
7. **Question count**: reported for each lesson.

The walk also does a real retry loop: deliberately wrong answer -> feedback ->
return to teach -> retry question -> teach-back check (vague answer fails, full
answer passes).

**Limit, stated plainly:** a walk proves that the teaching steps exist in the
lesson and are reachable. It does **not** prove that a child learned from it.
No child was tested. No macOS app was built, installed, or opened. No app on
sb's Mac was touched.

### How the audit was split

- Five subjects were audited in parallel by subagents, with pre-fix reports:
  - `reports/audit-fsmq.md`
  - `reports/audit-physics.md`
  - `reports/audit-chemistry.md`
  - `reports/audit-biology.md`
  - `reports/audit-geography.md`
- The remaining subjects (Maths, CS, DT, English, Spanish, IMO, UKChO, BIO)
  were walked by me against a pre-fix baseline copy (`git archive HEAD` in
  `out/base-head/`) and the fixed worktree.
- Baseline log: `out/r37-baseline-walk.log` (21 lessons, **108 issues**).
- Post-fix log: `out/r37-current-walk.log` (21 lessons, **0 issues**).
- Subagent claims were not taken on trust. Every fix was re-walked with the
  same walker and locked by `tests/unit/round37.test.js`.

## Pre-fix findings (what the audit found)

The same defects appeared across subjects:

1. **Course lessons repeated one paragraph for all 19 steps.** Example:
   `physics-course-elec-power-i2r` showed the same "Combining P = I V with
   V = I R gives P = I^2 R..." paragraph and the same 4 ohm / 3 A example on
   every step. 126 of 126 Biology course lessons did the same.
2. **No hints.** 2,927 questions had no hint or only a generic line such as
   "Look at the key chemistry words for this lesson." or "Use the key facts in
   the explanation."
3. **Worked examples gave away the answer.** Example: `physics-forces-ks3`
   step 2 asked about 10 N and 4 N and the example above it ended
   "10 - 4 = 6 N to the right."; `englang-parts-of-speech-ks3` asked for the
   verb and the example said "saved is the verb."
4. **Wrong feedback did not say why.** It showed the rule or "The correct
   answer is: ...", with no reference to what the learner wrote and no reason.
5. **Re-teach repeated the first explanation.** Auto re-teach was
   "Key idea: <same why>. Work through the worked example again ... <same
   example>."
6. **Retry was the same question with a prefix.** Typed retry read
   "Fresh question on the same skill: <identical prompt>". Choice retry only
   shuffled options.
7. **Teach-back had junk points.** "Spec point 4BI1 2.10 · Core." and "Redo the
   worked example if a question felt hard." counted as ideas in 529 lessons.
8. **Padding repeated base questions and examples.** Legacy lessons copied the
   3 base questions word for word into 8 "Practice:" steps. Course lessons
   cycled about 9 prompts and 2 examples across 19 steps.

Each subagent report has the exact quotes. The common pattern: the engine had
the fields, but it did not enforce them, so a lesson could ship as a quiz.

## What was fixed

All fixes are central (in `cleanLesson` and helpers in `src/core/lesson.js`,
`src/core/teaching.js`, and the renderer `src/renderer/ui-actions.js`), so every
built-in lesson gets them, not only the sampled ones.

- **Hints**: `autoHintFor` fills every empty or generic hint from the step's
  re-teach/why/teach, without giving the answer. It falls back to a real clue:
  first letter and letter count for a key word, first word and word count for
  a key phrase, first characters for formulas, "check the units or percent
  sign" for numeric. Result: **0 empty hints, 0 generic hints** in 25,736
  questions.
- **Worked-example answer leaks**: `exampleShowsAnswer` handles numeric
  (including single digits, coordinates, fractions and equivalent
  inequalities), typed word/phrase answers in the last sentence, and choice
  answers. `fadeShownAnswer` hides only the answer in the last sentence (or
  last line) and keeps the example readable. Number setup values are not
  mangled.
- **Feedback says why**: every wrong answer now has `wrongReason` built by
  `wrongReasonFor`: "You wrote 'X'. The answer is 'Y'. <reason>", using the
  step's why/teach (diagnosis first when one exists). Rendered as
  `data-wrong-reason`.
- **Re-teach is new**: auto re-teach now keeps only the answer sentence when
  the old reason was the whole teach paragraph, adds a second explanation
  ("Another way to see it": analogy/formal wording from `Teaching.buildStyles`)
  and a step-by-step worked-example pointer plus the hint. It no longer walls
  the same example text again. Added a states-of-matter particle analogy.
- **Step focus**: when steps share one concept paragraph (all course lessons),
  each repeated step gets "\n\nThis question focuses on: <step idea>" from the
  re-teach/why, so the page is not identical 19 times.
- **Retry**: typed/numeric retries become "Try the same method on a worked
  example. Complete the last step." with a real step-by-step `pathSteps` list
  (from `Teaching.buildFaded`) when the faded answer differs from the original
  answer. The retry path is rendered on the teach screen as
  `data-worked-path` with why notes.
- **Teach-back**: recap/teach-back points filter spec codes and filler lines and
  rebuild at least 2 real ideas (final teach sentence fallback).
- **Faded examples**: `Teaching.buildFaded` detects an already-faded "?", reads
  the final value after the last marker, accepts mixed numbers and units, and
  adds the faded last line instead of trailing "-> ?".
- **Renderer**: shows `data-wrong-reason`, `data-path-steps`,
  `data-worked-path`, and `data-another-way`; subject-safe formatting for
  non-maths step extras.
- **No app-closing behaviour added anywhere.** Lessons still block distraction
  and bring OnTask forward; no quit or kill of sb's apps.

Whole-set metrics after fixes (1,596 lessons, 25,736 questions):

| Check | Before | After |
|---|---:|---:|
| Questions with teaching before asking | had gaps | 25,736 / 25,736 |
| Steps missing teach text | some | 0 |
| Worked example present (kept readable) | some missing | 25,734 non-final checks (final reuses step) |
| Empty hints | 2,927 (empty or generic) | 0 |
| Generic hints | 2,927 | 0 |
| Why / reason on questions | present but not learner-specific | 25,736 with learner-specific wrongReason |
| Re-teach present | 25,736 (many repeats) | 25,736, auto ones rewritten |
| Focused repeated steps | 0 | 22,598 |
| Lessons with real 2+ idea recap/teach-back | 1,067 / 1,596 (529 junk) | 1,596 / 1,596 |
| Lessons with a teach-back check | 1,596 | 1,596 |

## Per-lesson table (walked lessons)

Columns: Qs = question count (steps + final check). "Explain" notes if the
teach text is shared across repeated steps. Issues = walker issues pre-fix ->
post-fix. Pre-fix numbers come from `out/r37-baseline-walk.log`; post-fix all
were re-walked with 0 issues. Subagent-audited lessons not in the 21-lesson
baseline are marked `*` and had their pre-fix gaps listed in their report.

| Subject | Lesson | Qs | Explain before asking | Worked example | Hint | Why wrong | New re-teach | Teach-back | Issues pre -> post |
|---|---|---:|---|---|---|---|---|---|---|
| Maths KS3 | `maths-fractions-ks3` | 12 | Yes | Yes, faded where it leaked | Yes | Yes, names answer + reason | Yes, fresh wording | Yes, 2+ ideas | 8 -> 0 |
| Maths GCSE | `maths-fractions-gcse` | 12 | Yes | Yes, faded | Yes | Yes | Yes | Yes | 10 -> 0 |
| Maths 4MA1 | `maths4ma1-reverse-percentages` | 10 | Yes, per-step focus | Yes | Yes | Yes | Yes | Yes | 0 -> 0 |
| FSMQ | `fsmq-quadratic-formula` | 10 | Yes, focus line added where shared | Yes, faded | Yes (was 3 missing) | Yes | Yes (was template repeat) | Yes | 8* -> 0 |
| Physics | `physics-course-elec-power-i2r` | 20 | Yes (same concept, focus line per step) | Yes, faded | Yes (was 20 missing) | Yes (was "Not quite." only) | Yes (was same example) | Yes, 4 ideas (was junk points) | 10* -> 0 |
| Physics KS3 | `physics-forces-ks3` | 12 | Yes | Yes, faded where 10-4=6 leaked | Yes (was 2 missing) | Yes | Yes | Yes | 8* -> 0 |
| Chemistry | `chemistry-course-states-particles` | 20 | Yes (focus line per step) | Yes, faded | Yes (was generic) | Yes, why + reason | Yes, new analogy (was same paragraph) | Yes, 4 ideas (was spec filler) | 10* -> 0 |
| Biology | `biology-course-enzymes-basics` | 20 | Yes (focus line per step) | Yes, faded | Yes (was 20 missing) | Yes | Yes (was same why+example) | Yes, real ideas (was spec filler) | 8* -> 0 |
| Geography | `geography-course-coastal-waves` | 20 | Yes (focus line per step) | Yes, faded | Yes (some generic) | Yes | Yes | Yes (was spec filler) | 14* -> 0 |
| CS 8525 | `cs8525-binary-search` | 20 | Yes (focus line per step) | Yes | Yes | Yes | Yes | Yes | 0 -> 0 |
| DT 8552 | `dt8552-systems-input-process-output` | 20 | Yes (focus line per step) | Yes | Yes | Yes | Yes | Yes | 0 -> 0 |
| DT 8552 | `dt8552-robotics-automation` | 20 | Yes (focus line per step) | Yes | Yes | Yes | Yes | Yes | 0 -> 0 |
| English Lang | `english-language-course-comprehension-retrieval` | 20 | Yes (focus line per step) | Yes | Yes | Yes | Yes | Yes | 0 -> 0 |
| English Lit | `english-literature-course-inspector-theme-class` | 20 | Yes (focus line per step) | Yes | Yes | Yes | Yes | Yes | 0 -> 0 |
| Spanish | `spanish-course-theme-environment-1` | 20 | Yes (focus line per step) | Yes | Yes | Yes | Yes | Yes | 2 -> 0 |
| IMO | `imo-nt-divisibility` | 12 | Yes | Yes, faded | Yes | Yes | Yes | Yes | 8 -> 0 |
| IMO (handout) | `imo-ho-orders` | 12 | Yes | Yes, faded | Yes | Yes | Yes | Yes | 0 -> 0 |
| IMO (handout) | `imo-ho-doublecount` | 12 | Yes | Yes, faded | Yes | Yes | Yes | Yes | 0 -> 0 |
| IMO proof | `imo-sl-p1` | 4 | Yes, hints-only proof coaching | Yes | Yes | Yes | Yes | Yes | 0 -> 0 |
| UKChO | `ukcho-r1-bronze` | 5 | Yes | Yes | Yes | Yes | Yes | Yes | 0 -> 0 |
| UKChO | `ukcho-r1-iodate` | 5 | Yes | Yes | Yes | Yes | Yes | Yes | 0 -> 0 |
| BIO | `bio-alg-binary` | 12 | Yes | Yes | Yes | Yes | Yes | Yes | 8 -> 0 |
| BIO | `bio-dp-intro` | 12 | Yes | Yes | Yes | Yes | Yes | Yes | 8 -> 0 |

Other lessons walked in the baseline log, all 0 issues post-fix:
`cs-variables-data-types-ks3` (8 -> 0), `dt8552-new-emerging-technologies-overview`
(0 -> 0), `englang-parts-of-speech-ks3` (14 -> 0), `englit-macbeth-guilt-gcse`
(10 -> 0), `spanish-present-ar-ks3` (16 -> 0), `imo-proof-direct` (8 -> 0),
`imo-adv-recurrence` (8 -> 0). Subagent extra lessons (FSMQ
`fsmq-index-laws-multiply-divide`, `fsmq-discriminant`; Physics
`physics-course-elec-iv-characteristics`; Biology `biology-cells-ks3`,
`biology-digestion-gcse`; Geography `geography-rivers-ks3`,
`geography-course-tropical-storm-formation`; Chemistry
`chemistry-atomic-structure-gcse`, `chemistry-course-formulae-balancing-equations`)
are covered by their reports and by the same central fixes.

IMO handout lessons cite real sources: Evan Chen, *Orders Modulo a Prime*;
Yufei Zhao handouts; Evan Chen double-counting handout. No IMO problem was
invented.

## Whole-set scan after fixes (honest remainder)

Running `auditLesson` over all **1,596 lessons** now gives:

- **1,530 lessons: 0 issues.**
- **66 lessons (4.1%): 161 step issues remain**, in two kinds:
  - **120 x "worked example shows the question answer."** Mostly templated or
    edge-case examples: Spanish vocabulary sentences that contain the word,
    DT examples cycling one phrase, history date examples, and numeric setup
    lines where the final value is not after a clear marker. The answer is
    faded in the common cases, but these templated cases still leak the answer
    in the example text.
  - **41 x "re-teach repeats the first explanation."** Mostly Spanish vocabulary
    (27 lessons) where the authored re-teach and the teach both quote the same
    example sentence. The similarity is 0.75 to 0.77, just over the check
    threshold. These are real near-repeats, not false alarms.

All 23 representative lessons above pass with 0 issues.

## What is still weak

1. **Course lessons still share one concept paragraph.** Every course step now
   has its own "This question focuses on: ..." line and its own hint/feedback
   path, but the main teach paragraph is still the same for all 19 steps. A
   learner who misses the concept reads the same paragraph again (with a new
   focus line), not 19 hand-written explanations.
2. **Padded practice steps still repeat base prompts.** Practice steps now show
   a faded step-by-step path and focused teach text, and typed retries get a
   new worked-example completion when its answer differs. But the question count
   is kept (20/12) and many practice prompts are still the same base question
   with a wrapper, so repetition remains in the question bank.
3. **Templated worked examples cycle 2-3 examples per course lesson** (for
   example Physics power, Geography waves, Chemistry states, DT). The example
   matched to each step is still generic, and 120 step-level leaks remain in
   templated/edge cases.
4. **Wrong feedback names the answer and gives the reason, but rarely names a
   misconception.** "You wrote X. The answer is Y. <reason>" is now always
   present. A subject-specific diagnosis (for example confusing protein with
   carbohydrate) fires only where one was authored.
5. **Spanish vocabulary re-teach and examples are still close repeats** (27
   lessons flagged). Spanish examples also use one sentence frame
   ("En mi opinion, X es muy importante").
6. **IMO source coverage is mixed.** The three handout lessons cite Evan Chen or
   Yufei Zhao handouts. Other IMO lessons cite other real sources, not
   handouts, and the handout walker leaves 3 other IMO lessons with a small
   number of example-leak flags.
7. **No macOS build and no real Electron click-through was done in this round**
   for the new `data-wrong-reason` / `data-path-steps` / `data-worked-path`
   rendering. Affected Linux Electron UI tests were run (see results below);
   the macOS app was not built, installed, opened, or touched.
8. **A walk proves the teaching steps exist, not that a learner learned.** No
   children were tested and no learning gain was measured.

## Checks run

| Check | Result |
|---|---|
| `tests/unit/round37.test.js` (10 new tests) | 10 pass, 0 fail |
| Full `npm test` | 384 tests: 383 pass, 0 fail, 1 skipped (platform-specific test on this Linux runner) |
| 11 validators (`scripts/validate-*.js`) | 11 exit 0, 0 failures |
| Affected Electron UI tests (Linux Xvfb) | 5 pass, 0 fail (`lesson lock`, `lesson browser`, `subject lessons`, `olympiad IMO lesson`, `olympiad IChO and BIO lessons`) |
| Targeted lesson tests (lesson, lesson-session, lesson-lock) | 30 pass, 0 fail |

Note on the earlier full-test run: it exposed 3 regressions from the fixes
(Spanish short faded example, a Round 25 test that still expected the old
generic chemistry hint, and the Round 28 mastery helper not reading the retry
question). All 3 were fixed and the full suite was rerun clean (log:
`out/r37-npm-test2.log`). The Round 25 expected hint was updated to the new
specific clue because generic hints are now forbidden.

## Files changed

- `src/core/lesson.js`: hint auto-fill, fade/leak logic, `wrongReasonFor`,
  focused repeated steps, re-teach rebuild, retry path, recap/teach-back
  filtering, `exampleFinalRaw`/`exampleShowsAnswer`.
- `src/core/teaching.js`: `extractFinalValue`, `buildFaded` hardening, states
  of matter analogy.
- `src/renderer/ui-actions.js`: feedback reason, step-by-step path, teach-screen
  worked path, re-teach "another way", subject-safe extras.
- `scripts/teaching-audit-walk.js`: learner walker and `auditLesson`.
- `tests/unit/round37.test.js`: Round 37 regression tests.
- `reports/audit-{fsmq,physics,chemistry,biology,geography}.md`: pre-fix
  subagent audits.
- `reports/teaching-audit-round37.md`: this report.
