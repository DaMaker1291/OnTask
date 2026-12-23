# Round 37 teaching audit · Physics

## Method
Zero-knowledge learner walk over three built-in Physics lessons with `node scripts/teaching-audit-walk.js` (real core lesson engine: teach step, worked example, question, hint, deliberately wrong answer, feedback, return to explanation, retry question, teach-back). Raw lesson data read from `src/core/lessons/physics.js` and `src/core/lessons/physics-course.js`. No Electron UI run. A walk proves the lesson contains the teaching steps; it does not prove a child learned.

Lessons walked:
- `physics-course-elec-power-i2r` (GCSE course, 19 steps + final = 20 questions)
- `physics-course-elec-iv-characteristics` (GCSE course, 19 steps + final = 20 questions)
- `physics-forces-ks3` (KS3 legacy, 3 base + 8 practice steps + final = 12 questions)

| Lesson | Explains before asking | Worked examples | Per-step help (hint) | Feedback says WHY wrong | Re-teach is a NEW explanation | Teach-back | Questions |
|---|---|---|---|---|---|---|---|
| `physics-course-elec-power-i2r` | Yes, first step explains P = I²R, but the same paragraph is repeated for all 19 steps | One example (4 Ω, 3 A), repeated 19 times; it gives the answer for steps 1–5 and 18 | **No** – hint empty on all 20 questions | **Partly** – a correct rule is shown, but summary is only "Not quite." and nothing refers to the learner's answer. No diagnosis | **Weak** – every re-teach is the auto text "Key idea: … Work through the worked example again…" plus the same example | Yes, 4 points; rejects "I do not know", accepts a full explanation | 20 |
| `physics-course-elec-iv-characteristics` | Yes, first step explains I–V graphs, repeated verbatim for all 19 steps | One example, repeated 19 times; shows answers for steps 6 and 8 | **No** – hint empty on all 20 questions | **Partly** – correct rule shown, no reason tied to the learner's answer, no diagnosis | **Weak** – same auto "Key idea: … worked example again" text on every step | Yes, 4 points | 20 |
| `physics-forces-ks3` | Yes, 3 clear teaching paragraphs | 3 worked examples, but step 2 example uses the exact numbers of the question (10 N and 4 N) and gives 6 N | **Mostly** – 2 of 12 questions have no hint (steps 3 and 9); generated practice hides it behind a generic "One key term is enough." | **Partly** – step 1 feedback "Gravity pulls objects without touching them." is a good reason, but it never says what the learner's choice got wrong | **Yes on base steps** (tug-of-war re-teach for resultant force); practice steps reuse the base teach | Yes, 3 points | 12 |

## Gaps found (with quoted text)

1. **Course lessons are a quiz bank, not a lesson.** `physics-course.js` builds 19 steps with one fixed `teach` and `example` (lines 189–199): every step title is "…: practice 1…19", and the same two paragraphs appear on all of them. The learner sees the same page 19 times with only the question changing. Example from `physics-course-elec-power-i2r`: "Combining P = I V with V = I R gives P = I^2 R…" repeated on steps 1–19 with the same "A 4 ohm resistor carries 3 A…" example.
2. **No per-step help on the course lessons.** `termChoice` sets `hint: ''` and `factChoice` uses `f.h || ''`; physics-course wraps that with `''`, so all 20 questions in each of these lessons have an empty hint (2,144 of 2,121+ physics questions overall lack hints).
3. **Auto re-teach is a restatement.** `improveQuestionReteach` replaces the missing re-teach with "Key idea: &lt;why&gt; Work through the worked example again…" plus the same worked example. A learner gets the same example again, not a new explanation.
4. **Wrong-answer feedback does not use the learner's answer.** In every walk the summary was "Not quite." and the "why" line stated the correct rule. It never says "you answered X, which confuses A with B" and no misconception diagnosis fired (`diagnosis: none` on all three first steps).
5. **Legacy practice padding repeats the same problem and example.** `physics-forces-ks3` practice 4 is word-for-word base step 1 ("Which of these is a non-contact force?") with the same example; practice 5 repeats base step 2 and its example shows "10 − 4 = 6 N" for the question asking for 10 N and 4 N. Steps 4–11 all repeat a base example.
6. **Retry repeats the question.** After a wrong answer the "fresh question" was the same prompt with the prefix "Fresh question on the same skill: …" (choice options are re-shuffled only). It does not give a new problem or a step-by-step path.
7. **Duplicate/overlapping questions.** `physics-course-elec-power-i2r` step 1 asks "Write the power equation…", step 3 asks "Choose the correct answer: Write the power equation…", and step 5 asks for the definition of "P = I^2 R" already stated in step 1.

## Fix ideas
- In `physics-course.js`, derive per-term teaching: put the term and its definition at the top of each term step, and the fact's reason in the teach text for fact steps, with a short hint from the fact/why.
- Fill a default hint in `normalizeQuestion` from `reteach`/`why` when `hint` is empty so no question lands with no help.
- In wrong-answer feedback, add a sentence using the learner's given answer and expected answer (and the step's hint), e.g. "You wrote X. This question needs Y because …".
- Stop padding legacy lessons with identical questions/examples. Give practice steps a faded worked path (last line "?") and a genuinely varied problem, or reduce the repeat cycle.
- Make the retry question a different problem (or a faded worked-example completion) instead of prefixing the same prompt.
