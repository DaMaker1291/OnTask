# Round 25 zero-knowledge playtest — AQA 8552 Design and Technology

## Method

- App: real Electron app, `ONTASK_TEST_MODE=1`, `ONTASK_SEED=demo`, fresh temporary `ONTASK_DATA_DIR` for each lesson, Xvfb display 91.
- Role: a learner with no prior Design and Technology knowledge. I did not use the lesson model answer to choose explanations, and I deliberately answered the first question wrong once.
- Lessons: 3 lessons across the difficulty range (Foundation, Core, Stretch). I checked the lesson id, title and difficulty in the app snapshot before starting.
- For each lesson I read the teaching and worked example, asked the Ask tutor a naive from-zero question, asked for a hint, advanced to the question, asked for a hint and a second naive explanation, submitted a deliberately wrong answer, read the feedback and re-teach, then advanced to the retry screen.
- Script and raw capture were temporary files outside the repo (`/tmp/r25-dt-results.json`). No app source or test files were changed.
- No console or page errors were seen in any of the 3 lessons.

## Lessons tested

| Lesson id | Title | Difficulty | Question path |
|---|---|---|---:|
| `dt8552-systems-input-process-output` | Systems Approach: Input, Process, Output | Foundation | 1 of 28 |
| `dt8552-levers-and-moments` | Levers and Moments | Core | 1 of 28 |
| `dt8552-heat-treatment` | Heat Treatment and Thermal Forming | Stretch | 1 of 28 |

---

## 1. `dt8552-systems-input-process-output` — Foundation

### Teaching screen

- Eyebrow: `QUESTION 1 OF 28 · LEARN`
- Heading: `Systems Approach: Input, Process, Output: practice 1`
- The teaching text explains inputs, process, outputs and feedback, then says: “For an autonomous ball-collecting robot, an ultrasonic sensor is an input, the microcontroller program is the process, and the drive and intake motors with a status LED are outputs. Feedback from a wheel encoder tells the controller how far the robot has moved so it can correct its speed.”
- Worked example text: “A robot ball collector diagram: ultrasonic distance sensor (input) -> microcontroller compares reading with 15 cm (process) -> intake motor and LED (output).”
- Stuck point: the worked example is described as a diagram but has no diagram, and it does not show the feedback path that the teaching paragraph calls important. A from-zero learner cannot see what a feedback loop looks like in the example.

### Ask tutor (teach screen)

Asked: “I do not know anything about this topic. Please explain it from the start.”

Answer shown:

> “I cannot answer that from this lesson  
> I cannot answer that from this lesson’s offline content. OnTask has no internet or AI key here. Try asking Freebuff (it stays allowed during the lesson), or re-read step 1: Systems Approach: Input, Process, Output: practice 1.”

This is a full refusal for a reasonable from-zero request. It offers Freebuff and re-reading, not an explanation.

### Hint (teach and question screens)

Asked: “Give me a hint”

Answer shown:

> “Hint for this step  
> Re-read the worked example for “Systems Approach: Input, Process, Output: practice 1”. Ask yourself what the question is testing, then try the first small step on your own.”

The hint is generic. It does not point to “input”, does not explain the word, and does not tell the learner what a first small step is.

### Question

- Type: typed
- Prompt: “Name the design and technology term: a sensor, switch or user action that supplies information or energy to a system”
- Expected answer: `input`

### Ask tutor (question screen)

Asked: “I still do not understand what this question is asking. Explain the words and give a simple example.”

Answer shown: the same refusal (“I cannot answer that from this lesson”), with no definition of “sensor”, “switch” or “supplies information or energy”.

### Deliberately wrong answer and feedback

I typed `zzzz completely wrong`.

Feedback shown:

> “MARKED · NOT QUITE  
> Not quite yet. Let us look at it another way.  
> Not quite yet.  
> Offline fallback used: no AI model marked this answer (No AI provider is set up.). Set up AI marking in Settings.  
> TRY THIS WAY  
> Use the worked example for Systems Approach: Input, Process, Output and the key idea: A system diagram shows input blocks feeding a process block that drives output blocks; feedback returns a measured output signal to the process so the controller can reduce error.”

Stuck points:

- The feedback never says what the learner’s answer got wrong or what part of the question was missed. It gives the general key idea, not the specific term asked for.
- “TRY THIS WAY” tells the learner to “use the worked example” and “try the question again”, but does not tell them which line of the example answers this question.
- The AI fallback notice appears inside the wrong-answer feedback and tells the learner to “Set up AI marking in Settings”; this is a distraction in the middle of a re-teach.
- After advancing, the retry screen says `QUESTION 1 OF 28 · TRY AGAIN · ATTEMPT 2 OF 3` and shows the same prompt. That part works.

---

## 2. `dt8552-levers-and-moments` — Core

### Teaching screen

- Eyebrow: `QUESTION 1 OF 28 · LEARN`
- Heading: `Levers and Moments: practice 1`
- Teaching text includes: “A lever is a rigid bar that turns about a pivot or fulcrum. The effort is the force applied, the load is the resistance moved, and the distances from the pivot are the effort arm and load arm. Moment = force x perpendicular distance from the pivot, measured in newton-metres.”
- Worked example text: “A robot scoop is a first class lever: the servo effort 4 cm from the pivot balances a 6 N load 2 cm from the pivot, needing 3 N effort.”
- Stuck point: the worked example skips the working line. It jumps from “4 cm”, “6 N” and “2 cm” to “needing 3 N effort” without showing `6 N × 2 cm = effort × 4 cm`, so a learner who does not know moments cannot see where 3 N comes from.

### Ask tutor (teach screen)

Asked: “I do not know anything about this topic. Please explain it from the start.”

Answer shown: the same refusal:

> “I cannot answer that from this lesson  
> I cannot answer that from this lesson’s offline content. OnTask has no internet or AI key here. Try asking Freebuff (it stays allowed during the lesson), or re-read step 1: Levers and Moments: practice 1.”

### Hint

Asked: “Give me a hint” on both teach and question screens.

Answer shown:

> “Hint for this step  
> Re-read the worked example for “Levers and Moments: practice 1”. Ask yourself what the question is testing, then try the first small step on your own.”

Again generic: it does not point to the definition of a lever or the part of the text that says “a rigid bar that turns about a pivot”.

### Question

- Type: typed
- Prompt: “Name the design and technology term: a rigid bar that turns about a pivot to move a load with an effort force”
- Expected answer: `lever`

### Ask tutor (question screen)

Asked: “I still do not understand what this question is asking. Explain the words and give a simple example.”

Answer shown: the same refusal. It does not explain “rigid bar”, “pivot” or “effort force”.

### Deliberately wrong answer and feedback

I typed `zzzz completely wrong`.

Feedback shown:

> “MARKED · NOT QUITE  
> Not quite yet. Let us look at it another way.  
> Not quite yet.  
> Offline fallback used: no AI model marked this answer (No AI provider is set up.). Set up AI marking in Settings.  
> TRY THIS WAY  
> Go back to the teaching for Levers and Moments and match each key term to its definition.”

Stuck points:

- The feedback does not tell the learner that the answer is a single key term or that the prompt is a definition. “Match each key term to its definition” is vague and does not tell them which definition to match.
- It does not repeat the part of the definition that signals the answer.
- After advancing, the retry screen correctly says `TRY AGAIN · ATTEMPT 2 OF 3` and repeats the prompt.

---

## 3. `dt8552-heat-treatment` — Stretch

### Teaching screen

- Eyebrow: `QUESTION 1 OF 28 · LEARN`
- Heading: `Heat Treatment and Thermal Forming: practice 1`
- Teaching text includes: “Annealing softens work-hardened metal so it can be bent or shaped; it is done by heating and cooling slowly. Hardening heats steel to red heat and quenches it quickly in oil or water to make it hard and brittle, and tempering reheats it to reduce brittleness. Case hardening hardens only the surface.”
- Worked example text: “A robot bumper bracket made from aluminium is annealed before bending so it does not crack at the bend, then left to cool slowly.”
- Stuck point: the teaching uses “work-hardened”, “quenches” and “brittleness” without explaining them, and the worked example says the bracket is annealed but does not show the heating/cooling sequence or why slow cooling gives softness. A from-zero learner has to guess which process the question asks for.

### Ask tutor (teach screen)

Asked: “I do not know anything about this topic. Please explain it from the start.”

Answer shown: the same refusal:

> “I cannot answer that from this lesson  
> I cannot answer that from this lesson’s offline content. OnTask has no internet or AI key here. Try asking Freebuff (it stays allowed during the lesson), or re-read step 1: Heat Treatment and Thermal Forming: practice 1.”

### Hint

Asked: “Give me a hint” on both screens.

Answer shown:

> “Hint for this step  
> Guiding question: what is the first thing the lesson says to notice in “Heat Treatment and Thermal Forming: practice 1”? Look at the worked example and try only that step.”

This is generic and circular: the learner is told to look for “the first thing the lesson says to notice”, but the lesson does not label anything in that way.

### Question

- Type: typed
- Prompt: “Name the design and technology term: heating a metal and cooling it slowly to soften it and relieve internal stress”
- Expected answer: `annealing`

### Ask tutor (question screen)

Asked: “I still do not understand what this question is asking. Explain the words and give a simple example.”

Answer shown: the same refusal. It does not explain “relieve internal stress” or distinguish annealing from hardening and tempering.

### Deliberately wrong answer and feedback

I typed `zzzz completely wrong`.

Feedback shown:

> “MARKED · NOT QUITE  
> Not quite yet. Let us look at it another way.  
> Not quite yet.  
> Offline fallback used: no AI model marked this answer (No AI provider is set up.). Set up AI marking in Settings.  
> TRY THIS WAY  
> Go back to the teaching for Heat Treatment and Thermal Forming and match each key term to its definition.”

Stuck points:

- The feedback says “match each key term to its definition”, but the question is a single definition and the learner has no list of key terms in front of them. It does not say which key terms to compare (annealing, hardening, tempering, case hardening).
- It does not explain why the learner’s answer was wrong.

---

## Difficulty list (with evidence)

1. **Ask tutor gives no explanation to a from-zero learner (3/3 lessons).** Every naive request (“I do not know anything about this topic. Please explain it from the start.” and “I still do not understand what this question is asking…”) returned “I cannot answer that from this lesson” and pushed the learner to Freebuff or “re-read step 1”. It did not explain the words or give a simple example in any lesson.
2. **“Give me a hint” is generic and does not give a next step (3/3 lessons).** Foundation and Core repeated “Re-read the worked example… Ask yourself what the question is testing, then try the first small step on your own.” Stretch asked a circular “Guiding question: what is the first thing the lesson says to notice…?” None of the hints pointed to the relevant definition or separated annealing/hardening/tempering.
3. **Wrong-answer feedback does not say why the answer was wrong (3/3 lessons).** Feedback was “Not quite yet. Let us look at it another way.” followed by a general key idea or “Go back to the teaching… match each key term to its definition.” It never referred to the learner’s answer or the specific word/part missed. The AI fallback note (“Offline fallback used: no AI model marked this answer… Set up AI marking in Settings”) is also shown inside the re-teach and adds noise.
4. **Worked example skips a working line (1/3 clearly; 2 others weak).** Levers says “4 cm… 6 N load 2 cm… needing 3 N effort” with no calculation. Systems calls the example a “diagram” but shows only a text arrow chain and omits the feedback path. Heat treatment does not show the heating and slow-cooling steps or why aluminium is annealed before bending.
5. **Learn screen is labelled like a question (3/3 lessons).** The first teaching screen says `QUESTION 1 OF 28 · LEARN` and the heading ends `: practice 1` (for example “Systems Approach: Input, Process, Output: practice 1”). A from-zero learner may think they have already missed a question before the first question appears.
6. **Technical terms are used without a plain-language gloss in Stretch (1/3 lessons).** “Work-hardened”, “quenches”, “brittleness” and “internal stress” are used before they are explained; the Ask tutor refusal means the learner has no in-app way to ask what they mean.

## What worked

- The lesson lock opened cleanly for all 3 lessons.
- The teaching text was visible, readable and matched the lesson title.
- The first question was typed and did not show the answer before the attempt.
- A wrong answer produced a clear “Not quite” state and took the learner back to the explanation before retry; the retry screen showed `TRY AGAIN · ATTEMPT 2 OF 3`.
- No console or page errors occurred.

## Coverage note observed during testing (not a playtest failure)

The lesson cards and first questions are all real AQA 8552 theory material. No NEA lesson was used in this 3-lesson difficulty sample; the documented 8552 NEA coverage gap remains recorded separately in `docs/real-questions-coverage.md`.
