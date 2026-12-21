# Round 25 zero-knowledge playtest — Biology 4BI1

Subject: Biology 4BI1 (Edexcel IGCSE). Learner persona: no prior Biology knowledge. The learner expected every lesson to teach the idea from the start, explain a wrong answer clearly, and give a useful hint without needing a teacher.

## Method

- Ran the real Electron app with `ONTASK_TEST_MODE=1`, `ONTASK_SEED=demo`, a fresh `ONTASK_DATA_DIR`, and Xvfb display 81.
- Opened each lesson in the real lesson lock UI with `window.ontask.startLesson({ lessonId })`.
- For each lesson: read the first teach screen and worked example, advanced to the first question, asked the Ask tutor `Give me a hint`, asked the Ask tutor `I do not understand this at all, please explain from the start`, submitted a deliberately wrong answer (`zzzz completely wrong`), read the marked feedback, advanced to the re-teach screen, and advanced again to the retry question.
- No console or page errors occurred.

## Lessons tested

| Difficulty | Lesson id | Title |
|---|---|---|
| Foundation | `biology-course-pathogens` | Pathogens: fungi, bacteria, protoctists and viruses |
| Core | `biology-course-enzymes-basics` | Enzymes: biological catalysts |
| Stretch | `biology-course-genetic-engineering-insulin` | Genetic engineering: producing human insulin |

## Findings by lesson

### Foundation — `biology-course-pathogens`

**Teach screen (step 1 of 28, Learn):**

> A pathogen is a microorganism that causes disease. Pathogens may be fungi, bacteria, protoctists or viruses. ... Viruses are not classified as living cells because they do not carry out all the characteristics of living organisms outside a host.

Worked example shown on the same screen:

> A Patient has malaria. Step 1 malaria is caused by Plasmodium. Step 2 Plasmodium is a protoctist, a single-celled eukaryote. Step 3 it is spread by mosquito bites, so the mosquito is a vector.

**Problem 1 — the worked example does not model the question that follows.** The question is:

> Pathogens: fungi, bacteria, protoctists and viruses: practice 1
>
> What is a pathogen?

The worked example is about classifying malaria and a mosquito vector. A learner who reads only the worked example to answer “What is a pathogen?” gets no model of how to write the definition. The learner had to go back to the first sentence of the long paragraph.

**Problem 2 — hint is a generic instruction, not a hint.** The `Give me a hint` response was:

> HINT FROM THIS LESSON
>
> Hint for this step
>
> Guiding question: what is the first thing the lesson says to notice in “Pathogens: fungi, bacteria, protoctists and viruses: practice 1”? Look at the worked example and try only that step.

This does not give any Biology clue (for example “say what it is and that it causes disease”) and points at a worked example that is not about the question.

**Problem 3 — Ask tutor does not answer the zero-knowledge question from the current step.** The response to `I do not understand this at all, please explain from the start` was:

> FROM THIS LESSON
>
> Pathogens: fungi, bacteria, protoctists and viruses: practice 6
>
> A pathogen is a microorganism that causes disease. Pathogens may be fungi, bacteria, protoctists or viruses.
>
> WORKED EXAMPLE · PATHOGENS: FUNGI, BACTERIA, PROTOCTISTS AND VIRUSES: PRACTICE 6
>
> A virus is compared with a bacterium. Step 1 both can cause disease. Step 2 the bacterium is a living cell with cytoplasm and a cell wall; the virus has no cytoplasm or cell wall, only a protein coat and genetic material. Step 3 the virus must use a host cell to reproduce.

It jumped to “practice 6”, not the current practice 1. It gave a definition and an unrelated virus/bacterium comparison. It did not explain the current question from the start.

**Problem 4 — wrong-answer feedback gives no reason and no correct answer.** After `zzzz completely wrong`, the screen showed:

> MARKED · NOT QUITE
>
> Not quite yet. Let us look at it another way.
>
> Not quite yet.
>
> Offline fallback used: no AI model marked this answer (No AI provider is set up.). Set up AI marking in Settings.
>
> TRY THIS WAY
>
> Go back to the worked example for Pathogens: fungi, bacteria, protoctists and viruses and follow each step, then use the key idea from the explanation.

The actual reason was stored in the feedback state (`A pathogen is a microorganism that causes a disease.`), but it was not shown on the screen. The learner cannot see what was missing or what the right answer is.

**Problem 5 — re-teach repeats the whole page with a generic line.** Advancing from feedback returned to the whole original teach screen with:

> GO BACK TO THE EXPLANATION
>
> Go back to the worked example for Pathogens: fungi, bacteria, protoctists and viruses and follow each step, then use the key idea from the explanation.

The same long paragraph and the malaria worked example were shown again. The retry question repeated:

> LET US TRY IT A DIFFERENT WAY
>
> Go back to the worked example for Pathogens: fungi, bacteria, protoctists and viruses and follow each step, then use the key idea from the explanation.

The re-teach did not say which part of the answer was missing or explain the definition in simpler words.

### Core — `biology-course-enzymes-basics`

**Teach screen:** enzymes are biological catalysts, proteins made of long chains of amino acids folded into a precise three-dimensional shape. The worked example is:

> Hydrogen peroxide breaks down slowly on its own, but catalase in potato makes it fizz rapidly. Step 1 the enzyme speeds up the reaction. Step 2 catalase is not used up, so it can work again. Step 3 catalase is a biological catalyst and a protein.

**Question:**

> Enzymes: biological catalysts: practice 1
>
> What type of biological molecule is an enzyme?

**Problem 1 — worked example does not directly model the answer.** The worked example shows catalase speeding up a reaction, not “an enzyme is a protein”. A learner must infer “protein” from the last line rather than see a worked answer to “what type of biological molecule”.

**Problem 2 — hint again is generic.** Response to `Give me a hint`:

> Guiding question: what is the first thing the lesson says to notice in “Enzymes: biological catalysts: practice 1”? Look at the worked example and try only that step.

It does not hint “protein” or “amino acids”.

**Problem 3 — Ask tutor jumps to a different step.** Response to `I do not understand this at all, please explain from the start`:

> FROM THIS LESSON
>
> Enzymes: biological catalysts: practice 10
>
> Enzymes are biological catalysts. They are proteins made of long chains of amino acids folded into a precise three-dimensional shape.
>
> WORKED EXAMPLE · ENZYMES: BIOLOGICAL CATALYSTS: PRACTICE 10
>
> Hydrogen peroxide breaks down slowly on its own, but catalase in potato makes it fizz rapidly. ...

It selected “practice 10” while the learner was on practice 1. It did contain the definition, but it did not tell the learner that it had moved to another step, and it did not walk through the current question.

**Problem 4 — wrong feedback is generic.** After the wrong answer:

> MARKED · NOT QUITE
>
> Not quite yet. Let us look at it another way.
>
> Not quite yet.
>
> Offline fallback used: no AI model marked this answer (No AI provider is set up.). Set up AI marking in Settings.
>
> TRY THIS WAY
>
> Go back to the worked example for Enzymes: biological catalysts and follow each step, then use the key idea from the explanation.

The actual `why` state said `Enzymes are proteins folded into a specific shape.`, but the screen did not show it.

**Problem 5 — re-teach and retry repeat the same generic line.** The re-teach screen repeated the full lesson text. The retry screen showed:

> LET US TRY IT A DIFFERENT WAY
>
> Go back to the worked example for Enzymes: biological catalysts and follow each step, then use the key idea from the explanation.

Again, no simpler explanation of “enzyme = protein” and no indication of what the learner got wrong.

### Stretch — `biology-course-genetic-engineering-insulin`

**Teach screen:** describes the human insulin gene, restriction enzymes, plasmids, ligase, transformed bacteria, fermenters and purification. The worked example is:

> A 1000 dm3 culture produces 0.25 g of insulin per dm3. Step 1 total insulin = 1000 x 0.25 = 250 g. Step 2 the insulin is extracted and purified from the broth. Step 3 one gram of pure insulin can treat many patients, so the yield must be checked against production costs.

**Question:**

> Genetic engineering: producing human insulin: practice 1
>
> Why is the human insulin gene inserted into bacteria rather than using pig insulin?

**Problem 1 — worked example is a yield calculation, not an answer to the question.** A zero-knowledge learner is asked why bacteria are used instead of pig insulin, but the worked example shows a 1000 dm3 yield calculation. It gives no model paragraph for the actual question (identical to human insulin, less immune reaction, unlimited supply).

**Problem 2 — hint is generic.** Response to `Give me a hint`:

> Guiding question: what is the first thing the lesson says to notice in “Genetic engineering: producing human insulin: practice 1”? Look at the worked example and try only that step.

The worked example is the yield calculation, so this hint actually sends the learner in the wrong direction.

**Problem 3 — Ask tutor returns the current step but does not explain from the start.** Response to `I do not understand this at all, please explain from the start`:

> FROM THIS LESSON
>
> Genetic engineering: producing human insulin: practice 1
>
> People with type 1 diabetes cannot produce enough insulin, so they need insulin injections to control their blood glucose. Insulin used to be extracted from pigs and cows, but animal insulin is not identical to human insulin, can cause immune reactions and had a limited supply.
>
> WORKED EXAMPLE · GENETIC ENGINEERING: PRODUCING HUMAN INSULIN: PRACTICE 1
>
> A 1000 dm3 culture produces 0.25 g of insulin per dm3. Step 1 total insulin = 1000 x 0.25 = 250 g. ...

The card did give the background about pig insulin, but its worked example was the unrelated yield calculation, and it did not directly explain the answer to the question in simple steps.

**Problem 4 — wrong feedback is generic.** After the wrong answer:

> MARKED · NOT QUITE
>
> Not quite yet. Let us look at it another way.
>
> Not quite yet.
>
> Offline fallback used: no AI model marked this answer (No AI provider is set up.). Set up AI marking in Settings.
>
> TRY THIS WAY
>
> Go back to the worked example for Genetic engineering: producing human insulin and follow each step, then use the key idea from the explanation.

The `why` state was `Human insulin made by GM bacteria is identical to human insulin, so it is less likely to trigger an immune reaction, and it can be made in unlimited amounts.` It was not shown.

**Problem 5 — re-teach repeats the whole lesson and generic line.** Same pattern: full teach text, “Go back to the worked example...” line, and retry question with “LET US TRY IT A DIFFERENT WAY” but no specific explanation of the human-vs-pig insulin answer.

## Top difficulties

1. **`Give me a hint` is a placeholder, not a real hint.** In all 3 lessons the hint was the same template: “Guiding question: what is the first thing the lesson says to notice in ‘[lesson]: practice N’? Look at the worked example and try only that step.” It gives no subject clue, and in the insulin lesson it points to an unrelated worked example.
2. **Ask tutor jumps to the wrong practice step or gives an off-topic worked example.** Naive “explain from the start” queries returned “practice 6” for pathogens and “practice 10” for enzymes, while the learner was on practice 1. The cards often include another step's worked example instead of explaining the current screen.
3. **Wrong-answer feedback never says why the answer was wrong or what the right answer is.** All 3 lessons showed the generic “Not quite yet. Let us look at it another way.” and “Try this way: Go back to the worked example for [lesson]...” The specific `why` reason existed in the feedback state but was not shown on screen.
4. **Worked examples do not model the question they sit next to.** Pathogens asks “What is a pathogen?” beside a malaria/mosquito example; enzymes asks “What type of biological molecule is an enzyme?” beside a catalase fizzing example; insulin asks why bacteria are used beside a yield calculation. This makes the first question harder for a zero-knowledge learner.
5. **Re-teach repeats the whole long page with a generic line instead of a targeted simpler explanation.** After a wrong answer the app returns to the entire original teach text and repeats “Go back to the worked example ... and follow each step”, without identifying what was missing or explaining the answer in smaller steps.
