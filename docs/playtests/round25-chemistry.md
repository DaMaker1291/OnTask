# Round 25 zero-knowledge playtest — Chemistry 4CH1

## Method

- Real Electron app launched with `ONTASK_TEST_MODE=1`, `ONTASK_SEED=demo` and a fresh temporary `ONTASK_DATA_DIR` for each lesson, using the same Playwright-core Electron launcher as `tests/ui/run-ui-tests.js`.
- No chemistry knowledge was assumed. For each lesson I read the teaching step and worked example, advanced to the first question, asked the Ask tutor twice (`I do not understand this at all, please explain from the start` and `Give me a hint`), deliberately submitted a wrong answer, read the feedback, advanced to the re-teach, submitted the correct answer on the retry, then asked the tutor `Why was my first answer wrong? Please explain the idea in simple words.`
- Tested on 21 December 2026 in a Linux container. No console or page errors occurred.
- This was a first-question and feedback/re-teach playtest, not a full 20-mastery completion run.

## Lessons played

| Band | Lesson id | Title | Meta shown |
|---|---|---|---|
| Core / easy | `chemistry-course-states-particles` | States of matter: particle arrangement, movement and energy | `4CH1 1.1` / `Core (non-bold)` |
| Core / harder | `chemistry-course-formulae-balancing-equations` | Balancing chemical equations | `4CH1 1.25` / `Core (non-bold)` |
| Extension / hardest | `chemistry-course-other-electrolysis-half-equations` | Half equations, oxidation and reduction at electrodes | `4CH1 1.59C` / `Extension (bold)` |

## Lesson 1 — `chemistry-course-states-particles`

### Teaching and worked example (as shown)

> "Solids have particles packed closely in a fixed regular arrangement that vibrate about fixed positions. Liquids have close but irregular particles that slide past each other, and gases have far-apart particles moving rapidly and randomly. A gas fills its container because its particles move freely in all directions."

Worked example:

> "In a solid such as ice, particles stay in fixed positions and only vibrate. When ice melts to water, the particles are still close together but can slide past each other, so water takes the shape of its container."

This teaching is clear. The lesson lock was read at the default desktop window.

### Question screen

Question 1, `practice 1`:

> "Name the scientific term: Particles packed closely in a fixed regular arrangement that vibrate about fixed positions."

Form hint:

> "Spelling matters for key words. Check the worked example if you are unsure."

The question copies the definition straight from the teaching text. A zero-knowledge learner can match "fixed regular arrangement" to "solid", but the screen does not ask the learner to use the idea; it only asks for the label.

### Ask tutor

Ask 1 — `I do not understand this at all, please explain from the start`:

- Result kind: `explanation`, source `FROM THIS LESSON`.
- Card title: `States of matter: particle arrangement, movement and energy · practice 5`.
- It returned the same states-of-matter paragraph and the same ice/water example.
- **Stuck point:** while the learner was on `practice 1`, the tutor labelled its explanation `practice 5` and did not explain the question word by word or show why "solid" is the answer.

Ask 2 — `Give me a hint`:

- Result kind: `hint`, source `HINT FROM THIS LESSON`.
- Exact text: `Guiding question: what is the first thing the lesson says to notice in “States of matter: particle arrangement, movement and energy · practice 1”? Look at the worked example and try only that step.`
- **Stuck point:** this is a generic instruction to re-read the page, not a usable hint. It does not point to "packed closely in a fixed regular arrangement" or say "think about the state of matter that keeps its own shape."

### Wrong answer and feedback

Submitted `zzzz completely wrong`. Feedback screen:

> "MARKED · NOT QUITE"
> "Not quite yet. Let us look at it another way."
> "Not quite yet."
> "Offline fallback used: no AI model marked this answer (No AI provider is set up.). Set up AI marking in Settings."
> "TRY THIS WAY"
> "Read the explanation again: Solids have particles packed closely in a fixed regular arrangement that vibrate about fixed positions. Liquids have close but irregular particles that slide past each other, and gases have far-apart particles moving rapidly and randomly. A gas fills its container because its particles move freely in all directions."
> "OnTask takes you back to the explanation before you try again."

The internal feedback state has `why: "The correct answer is: solid. Solids have particles packed closely..."` and `missed: []`, but the visible feedback does **not** say why the submitted answer was wrong, what word was expected, or which part of the answer was missing. It only repeats the whole teaching paragraph. The screen says "Let us look at it another way" and "TRY THIS WAY", but the re-teach text is the **same explanation** as the first teach step, not a different way.

### Re-teach and retry

After advancing, the screen returned to the same teach step with:

> "GO BACK TO THE EXPLANATION"
> "Read the explanation again: Solids have particles packed closely..."

Then the retry screen showed:

> "LET US TRY IT A DIFFERENT WAY"
> "Read the explanation again: Solids have particles packed closely..."
> "Question 1 of 28 / 20–30 min expected · Try again"

**Stuck point:** the "different way" is the identical explanation. A learner who did not understand the first time gets the same words again.

### Final Ask tutor

Question: `Why was my first answer wrong? Please explain the idea in simple words.`

> "OFFLINE TUTOR — I cannot answer that from this lesson — I cannot answer that from this lesson’s offline content. OnTask has no internet or AI key here. Try asking Freebuff (it stays allowed during the lesson), or re-read step 8: States of matter: particle arrangement, movement and energy · practice 8."

**Stuck point:** the learner asks why their own answer was wrong and the tutor refuses, then points to `step 8` even though the lesson is on `practice 1`. It also does not use the correct answer that the feedback state already knows (`solid`).

## Lesson 2 — `chemistry-course-formulae-balancing-equations`

### Teaching and worked example (as shown)

> "A balanced chemical equation has the same number of atoms of each element on both sides. Add coefficients before formulae to balance atoms; never change subscripts inside a formula. Check each element in turn and include state symbols after balancing if needed."

Worked example:

> "To balance hydrogen + oxygen -> water, write 2H2 + O2 -> 2H2O. Left: 4 H and 2 O; right: 4 H and 2 O. Dividing coefficients by 2 gives the simplest ratio."

**Stuck point:** the worked example says to divide the coefficients by 2, but does not show the result. Dividing `2H2 + O2 -> 2H2O` by 2 gives `H2 + 0.5 O2 -> H2O`, which is not the usual integer equation. A zero-knowledge learner is left unsure whether fractions are allowed or whether the example is asking them to do something else. It also skips the line that explains why coefficients may change but subscripts may not.

### Question screen

Question 1, `practice 1`:

> "Name the scientific term: A chemical equation with equal numbers of each type of atom on both sides."

Form hint:

> "Spelling matters for key words. Check the worked example if you are unsure."

**Stuck point:** the question asks for the term "balanced equation", but the worked example never uses that label; it only says "To balance ...". The phrase "A balanced chemical equation" is in the teaching text, not the worked example the form tells the learner to check.

### Ask tutor

Ask 1 — `I do not understand this at all, please explain from the start`:

- Result kind: `unsupported`, source `OFFLINE TUTOR`.
- Exact text: `I cannot answer that from this lesson’s offline content. OnTask has no internet or AI key here. Try asking Freebuff (it stays allowed during the lesson), or re-read step 13: Balancing chemical equations · practice 13.`
- **Stuck point:** the learner asked for an explanation from the start of the current step (`practice 1`) and the tutor refused, then sent them to `practice 13`. This is a jump to an unrelated later step and gives no explanation at all.

Ask 2 — `Give me a hint`:

- Result kind: `hint`.
- Exact text: `Guiding question: what is the first thing the lesson says to notice in “Balancing chemical equations · practice 1”? Look at the worked example and try only that step.`
- **Stuck point:** generic "look at the worked example" hint. The worked example does not contain the term "balanced equation", so this hint does not help answer the question.

### Wrong answer and feedback

Submitted `zzzz completely wrong`. Visible feedback:

> "Not quite yet. Let us look at it another way."
> "OFFLINE FALLBACK USED: no AI model marked this answer (No AI provider is set up.). Set up AI marking in Settings."
> "TRY THIS WAY — Read the explanation again: A balanced chemical equation has the same number of atoms of each element on both sides. Add coefficients before formulae to balance atoms; never change subscripts inside a formula. Check each element in turn and include state symbols after balancing if needed."

Again, `feedbackState.why` contains `The correct answer is: balanced equation...`, but the visible screen does not show it and does not explain why `zzzz completely wrong` failed. The "different way" is the same teaching text.

### Re-teach and retry

> "GO BACK TO THE EXPLANATION — Read the explanation again: A balanced chemical equation has the same number..."
> "LET US TRY IT A DIFFERENT WAY — Read the explanation again: A balanced chemical equation has the same number..."
> "Question 1 of 28 / 20–30 min expected · Try again"

**Stuck point:** same explanation repeated under a "different way" label.

### Final Ask tutor

> "I cannot answer that from this lesson’s offline content. OnTask has no internet or AI key here. Try asking Freebuff (it stays allowed during the lesson), or re-read step 8: Balancing chemical equations · practice 8."

The learner was on `practice 1`; the tutor pointed to `step 8` and could not explain why their first answer was wrong.

## Lesson 3 — `chemistry-course-other-electrolysis-half-equations` (Extension)

### Teaching and worked example (as shown)

> "Half equations show the electron gain or loss at each electrode. Reduction happens at the cathode and involves gaining electrons; oxidation happens at the anode and involves losing electrons. The electrons lost at the anode balance those gained at the cathode in the overall electrolysis reaction."

Worked example:

> "Cathode: Cu2+ + 2e- -> Cu (reduction). Anode: 2H2O -> O2 + 4H+ + 4e- (oxidation), or 2Cl- -> Cl2 + 2e-. To balance, multiply the cathode equation by 2 so electrons cancel."

**Stuck point:** the worked example stops before showing the multiplied cathode equation or the balanced overall equation. A zero-knowledge learner is told "multiply the cathode equation by 2 so electrons cancel" but never sees `2Cu2+ + 4e- -> 2Cu` or how `4e-` matches the anode. It also uses ASCII `->` and `Cu2+` instead of showing charges clearly (for example superscripts), so `2e-` and `Cu2+` are easy to misread.

### Question screen

Question 1, `practice 1`:

> "Name the scientific term: An ionic equation showing electron gain or loss at one electrode during electrolysis."

Form hint:

> "Spelling matters for key words. Check the worked example if you are unsure."

**Stuck point:** the teaching text starts with "Half equations show..." so the answer is findable, but the worked example only says "Cathode: ... Anode: ..." and never uses the term "half equation." The form tells the learner to check the worked example if unsure, but the example does not contain the term. A zero-knowledge learner may not know that an equation for one electrode is called a "half equation" rather than an "electrode equation" or "ionic equation."

### Ask tutor

Ask 1 — `I do not understand this at all, please explain from the start`:

- Result kind: `unsupported`.
- Exact text: `I cannot answer that from this lesson’s offline content. OnTask has no internet or AI key here. Try asking Freebuff (it stays allowed during the lesson), or re-read step 1: Half equations, oxidation and reduction at electrodes · practice 1.`
- **Stuck point:** this is the hardest lesson in the sample and the learner explicitly says they do not understand it at all. The Ask tutor refuses and gives no explanation, no worked breakdown, and no simpler wording. It points to the same step already on screen.

Ask 2 — `Give me a hint`:

- Result kind: `hint`.
- Exact text: `Re-read the worked example for “Half equations, oxidation and reduction at electrodes · practice 1”. Ask yourself what the question is testing, then try the first small step on your own.`
- **Stuck point:** this hint simply says "re-read the worked example", which is the same thing the screen already says. It gives no clue about "one electrode" or "electron gain or loss."

### Wrong answer and feedback

Submitted `zzzz completely wrong`. Feedback:

> "Not quite yet. Let us look at it another way."
> "TRY THIS WAY — Read the explanation again: Half equations show the electron gain or loss at each electrode. Reduction happens at the cathode and involves gaining electrons; oxidation happens at the anode and involves losing electrons. The electrons lost at the anode balance those gained at the cathode in the overall electrolysis reaction."
> "OnTask takes you back to the explanation before you try again."

Again the exact same explanation is returned under the "another way" heading, and the visible feedback never says why `zzzz completely wrong` is wrong or what expected term was missed. The internal `feedbackState.why` says `The correct answer is: half equation...`, but the UI does not show it on the first wrong try.

### Re-teach and retry

> "GO BACK TO THE EXPLANATION — Read the explanation again: Half equations show..."
> "LET US TRY IT A DIFFERENT WAY — Read the explanation again: Half equations show..."
> "Question 1 of 28 / 20–30 min expected · Try again"

### Final Ask tutor

> "I cannot answer that from this lesson’s offline content. OnTask has no internet or AI key here. Try asking Freebuff (it stays allowed during the lesson), or re-read step 8: Half equations, oxidation and reduction at electrodes · practice 8."

Again the learner was on `practice 1`, but the tutor points to `step 8`.

## Difficulty list (ranked)

1. **Ask tutor cannot give a full explanation for a zero-knowledge learner.** In 2 of 3 lessons, `I do not understand this at all, please explain from the start` returned `I cannot answer that from this lesson` (unsupported). In the easy lesson it returned an explanation but labelled it `practice 5` instead of `practice 1`. The tutor header itself warns `It gives hints, not marked answers`, so a learner who asks for a full explanation is not served.
2. **Ask tutor points to the wrong step number after the question changes.** On the first question (`practice 1`), the refusal suggested `re-read step 8` in lessons 1 and 3 and `re-read step 13` in lesson 2. That sends a confused learner to a later step they have not reached.
3. **The "Give me a hint" hint is generic and repeats what the screen says.** All 3 lessons gave `Guiding question: what is the first thing the lesson says to notice...` or `Re-read the worked example...` instead of a concrete clue about the answer. For lessons 2 and 3, the form also says `Check the worked example` but the worked example does not contain the term the question asks for.
4. **Wrong-answer feedback does not say why the answer was wrong.** All 3 lessons show only `Not quite yet. Let us look at it another way.` plus the full teach paragraph. The internal state has `why: "The correct answer is: solid/half equation..."` and `missed: []`, but the learner does not see the correct term or a reason about their answer on the first wrong try.
5. **The "different way" re-teach is the same explanation.** All 3 lessons label the re-teach `TRY THIS WAY` / `LET US TRY IT A DIFFERENT WAY` but repeat the identical teaching paragraph. In lesson 2 and lesson 3 the same wording is shown three times (teach, wrong feedback, retry). There is no smaller step, worked line, or alternative analogy.
6. **Worked examples skip a line or end on a confusing instruction.**
   - Lesson 2: `Dividing coefficients by 2 gives the simplest ratio` is never shown and would give `H2 + 0.5 O2 -> H2O`; a learner cannot tell what to do or whether fractions are allowed.
   - Lesson 3: `multiply the cathode equation by 2 so electrons cancel` is never shown as a multiplied equation or as the balanced overall reaction; a zero-knowledge learner cannot see the electron cancellation.
7. **First questions ask for a term copied from the teaching sentence rather than checking understanding.** All 3 first questions are `Name the scientific term:` followed by the definition from the teaching paragraph. This is solvable by word matching but does not show whether the learner understands the idea; in lesson 3 the term is an unfamiliar label (`half equation`) and neither the worked example nor the hint uses it.

## Things that worked

- The lesson lock opened without errors and the teach step, worked example and question screen were readable.
- Submitting a wrong answer forced a re-teach before retry, and the retry showed `Try again`.
- Submitting the correct answer then showed `MARKED · CORRECT` and `WHY THIS IS RIGHT`.
- No citation or fake answer was shown; the offline fallback was labelled plainly as `Offline fallback used: no AI model marked this answer`.
